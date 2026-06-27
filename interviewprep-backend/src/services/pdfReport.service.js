import PDFDocument from "pdfkit";


const generateAnalysisPDF = async (resume, analysis) => {
  return new Promise((resolve, reject) => {

    const drawSeparator = (doc) => {
      doc.moveDown(0.8);

      doc
        .moveTo(50, doc.y)
        .lineTo(550, doc.y)
        .strokeColor("#d1d5db")
        .stroke();

      doc.moveDown(0.8);
    }

    // create new PDF document
    const doc = new PDFDocument();

    // Store PDF chunks
    const buffers = [];
    // Collect binary chunks
    doc.on("data", (chunk) => {
      buffers.push(chunk);
    });

    // Register end event 
    doc.on("end", () => {
      const pdfBuffer = Buffer.concat(buffers);
      resolve(pdfBuffer);
    });
    doc.on("error", (error) => {
      reject(error);
    });

    // PDF contents start here
    doc.fontSize(24)
       .text("Resume Analysis Report", {
      align: "center"
    });

    drawSeparator(doc);

    doc.fontSize(12)
       .text(`Generated On: ${new Date().toLocaleString()
      }`);

    doc.moveDown();

    doc.text(`Resume: ${resume.originalName}`);

    drawSeparator(doc);

    doc.fontSize(18)
       .fillColor("#2563eb")
       .text("ATS Score");

    let scoreColor = "#dc2626";
    if (analysis.atsScore >= 80) {
      scoreColor = "#16a34a";
    }
    else if (analysis.atsScore >= 60) {
      scoreColor = "#f59e0b";
    }

    doc.moveDown(0.5);

    doc.fontSize(14)
       .fillColor(scoreColor)
       .text(`Score: ${analysis.atsScore}/100`);

    doc.fillColor("black");
    drawSeparator(doc);

    doc.fontSize(18)
    doc.text("Keyword Match");

    doc.moveDown(0.5)

    doc.fontSize(14)
    doc.text(`Match: ${analysis.KeywordMatchPercentage}%`);

    drawSeparator(doc);

    doc.fontSize(18)
       .text("Missing Keywords");

    doc.moveDown(0.5);

    doc.fontSize(14)
       .text(`${analysis.missingKeywords.length} Keywords Missing`);

    drawSeparator(doc);

    doc.fontSize(18)
       .text("Strengths");

    doc.moveDown(0.5);

    analysis.strengths.forEach(strength => {
      doc.fontSize(12);
      doc.text(`\u2022 ${strength}`);
    });

    drawSeparator(doc);

    doc.fontSize(18)
       .text("Areas to Improve");

    doc.moveDown(0.5);

    analysis.areasToImprove.forEach(area => {
      doc.fontSize(12);
      doc.text(`\u2022 ${area}`);
    });

    drawSeparator(doc);

    doc.fontSize(18)
    doc.text("Missing Keywords");

    doc.moveDown(0.5);
    analysis.missingKeywords.forEach(keyword => {
      doc.fontSize(12);
      doc.text(`\u2022 ${keyword}`);
    });

    drawSeparator(doc);

    doc.fontSize(18)
    doc.text("Recommendations");

    doc.moveDown(0.5);
    analysis.recommendations.forEach((recommendation, index) => {
      doc.fontSize(12);
      doc.text(`${index + 1}. ${recommendation}`);
    });

    // pdf end or trigger
    doc.end();
  });
};

export { generateAnalysisPDF }