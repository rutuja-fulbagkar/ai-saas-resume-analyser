import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema({

    resume:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Resume",
        required:true
    },

    atsScore:Number,

    overallScore:Number,

    readabilityScore:Number,

    grammarScore:Number,

    keywordScore:Number,

    experienceScore:Number,

    educationScore:Number,

    skillsScore:Number,

    summary:String,

    strengths:[String],

    weaknesses:[String],

    missingKeywords:[String],

    recommendations:[String],

    interviewTips:[String],

    aiModel:String,

    processingTime:Number

},{
    timestamps:true
});

export default mongoose.model(
"ResumeAnalysis",
resumeAnalysisSchema
);