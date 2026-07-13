import { Analysis } from "../models/analysis.model.js";
import { Resume } from "../models/resume.model.js";
import { generateAnalysis } from "../services/analysis.service.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js"
import { generateAnalysisPDF } from "../services/pdfReport.service.js";
import { generateInterviewQuestions } from "../services/gemini.service.js";
import { InterviewQuestion } from "../models/interviewQuestion.model.js";
import { Activity } from "../models/activity.model.js";

const analyzeResume = asyncHandler(async (req, res) => {
  console.log("Analyze resume API HIT!");
  const userId = req.user?._id;

  const resume = await Resume.findOne({
    owner: userId
  });

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  // existing analysis
  const existingAnalysis = await Analysis.findOne({
    owner: userId,
    resumeId: resume._id
  });

  if (existingAnalysis) {
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          existingAnalysis,
          "Analysis fetched sucessfully"
        )
      );
  }

  const parsedData = await generateAnalysis(resume);

  // save in db
  const analysis = await Analysis.create({
    owner: userId,
    resumeId: resume._id,
    atsScore: parsedData.atsScore,
    KeywordMatchPercentage: parsedData.keywordMatch,
    strengths: parsedData.strengths,
    areasToImprove: parsedData.areasToImprove,
    missingKeywords: parsedData.missingKeywords,
    recommendations: parsedData.recommendations
  });

  await Activity.create({
    owner: userId,
    type: "resume_analyzed",
    title: "Resume Analyzed",
    description: `ATS Score ${analysis.atsScore}/100`
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        analysis,
        "Resume analysis generated successfully"
      )
    )
}
)

const getAnalysis = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  const analysis = await Analysis.findOne({
    owner: userId
  });

  if (!analysis) {
    throw new ApiError(404, "Analysis not found!");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        analysis,
        "Resume analysis fetched successfully"
      )
    )
});

const reAnalyzeResume = async (req, res) => {
  console.log("Reanalyze Resume HIT!");
  const userId = req.user?._id;

  const resume = await Resume.findOne({
    owner: userId
  });

  const analysisData = await generateAnalysis(resume);

  const updatedAnalysis = await Analysis.findOneAndUpdate(
    {
      owner: userId,
      resumeId: resume._id
    },
    {
      $set: {
        atsScore: analysisData.atsScore,
        KeywordMatchPercentage: analysisData.keywordMatch,
        strengths: analysisData.strengths,
        areasToImprove: analysisData.areasToImprove,
        missingKeywords: analysisData.missingKeywords,
        recommendations: analysisData.recommendations,
        analyzedAt: new Date()
      },
      $inc: {
        analysisVersion: 1,
      }

    },
    {
      returnDocument: "after"
    }
  );

  if (!updatedAnalysis) {
    throw new ApiError(404, "Analysis not found");
  }

  await Activity.create({
    owner: userId,
    type: "resume_analyzed",
    title: "Resume Re-Analyzed",
    description: `ATS Score ${updatedAnalysis.atsScore}/100`
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        updatedAnalysis,
        "Resume re-analyzed successfully"
      )
    )
}


const exportAnalysisPDF = async (req, res) => {
  const userId = req.user?._id;

  const resume = await Resume.findOne(
    {
      owner: userId
    }
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found!");
  }

  const analysis = await Analysis.findOne({
    owner: userId,
    resumeId: resume._id
  });

  if (!analysis) {
    throw new ApiError(404, "Analysis not found");
  }

  const pdfBuffer = await generateAnalysisPDF(resume, analysis);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition",
    `attachment; filename="${resume.originalName}-analysis.pdf"`
  );
  return res.send(pdfBuffer);
}

const generateQuestions = asyncHandler(async (req, res) => {
  console.log("Generate Questions API HIT!");
  const userId = req.user?._id;

  const analysis = await Analysis.findOne({
    owner: userId
  });

  if (!analysis) {
    throw new ApiError(404, "Analysis not found");
  }

  const existingQuestions = await InterviewQuestion.findOne(
    {
      owner: userId
    }
  );

  if (existingQuestions && existingQuestions.interviewQuestionVersion === analysis.analysisVersion) {
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          existingQuestions,
          "Questions fetched successfully"
        )
      )
  };

  const questions = await generateInterviewQuestions(analysis);
  console.log("Questions: ", questions);

  await InterviewQuestion.findOneAndUpdate({
    owner: userId
  }, {
    questions,
    interviewQuestionVersion: analysis.analysisVersion
  }, {
    upsert: true,
    returnDocument: "after"
  });

  await Activity.create({
    owner: userId,
    type: "questions_generated",
    title: "Practical Questions Generated",
    description: `${questions.length} Technical Questions Created`
  });

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        InterviewQuestion,
        "Questions generated successfully"
      )
    )
});

const regenerateQuestions = asyncHandler(async (req, res) => {
  console.log("Regenerate questions API HIT!");
  const userId = req.user?._id;

  const analysis = await Analysis.findOne({
    owner: userId
  });

  if (!analysis) {
    throw new ApiError(404, "Analysis not found");
  }

  const questions = await generateInterviewQuestions(analysis);
  console.log("Generate interview Questions: ", questions);

  const updatedQuestions = await InterviewQuestion.findOneAndUpdate({
    owner: userId
  },
    {
      questions,
      interviewQuestionVersion: analysis.analysisVersion
    },
    {
      returnDocument: "after"
    }
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        updatedQuestions,
        "Questions regerated successfully"
      )
    )

});


export { analyzeResume, getAnalysis, reAnalyzeResume, exportAnalysisPDF, generateQuestions, regenerateQuestions }