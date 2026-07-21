
const sleep = (delay) => {
    new Promise((resolve) => {
        setTimeout(resolve, delay);
    })
}

export const generateContentWithRetry = async (ai, request, maxAttempts = 3) => {

    // Attempt 1 => 2 seconds wait
    // Attempt 2 => 5 seconds wait
    const delays = [2000, 5000];

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`Gemini attempt ${attempt}/${maxAttempts}`);
            const response = await ai.modals.generateContent(request);

            return response;
        } catch (error) {
            const status = error?.status || error?.response?.status;
            console.log(`Gemini attempt ${attempt} failed with status: ${status}`);

            // In temporary errors pr he automatic retry karen ge
            const retryableErrors = [429, 500, 502, 503, 504];

            if (!retryableErrors.includes[status]) {
                throw error;
            }

            // agr attempts max attempts ke equal hogye
            if (attempt === maxAttempts) {
                throw error;
            }

            // Attempt ke according wait time nikalo
            const delay = delays[attempt - 1];
            console.log(`Wait for ${delay / 1000} seconds before next attempt...`);

            // Execution yahan wait karege
            await sleep(delay);
        }
    }
}