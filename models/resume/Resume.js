import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    title:{
        type:String,
        default:"My Resume"
    },

    originalFileName:{
        type:String,
        required:true
    },

    storedFileName:{
        type:String,
        required:true
    },

    fileUrl:{
        type:String,
        required:true
    },

    fileType:{
        type:String,
        enum:[
            "pdf",
            "doc",
            "docx",
            "txt",
            "rtf",
            "odt",
            "html",
            "md"
        ],
        required:true
    },

    mimeType:{
        type:String,
        required:true
    },

    fileSize:{
        type:Number
    },

    extractedText:{
        type:String,
        default:""
    },

    language:{
        type:String,
        default:"en"
    },

    uploadStatus:{
        type:String,
        enum:[
            "uploaded",
            "extracting",
            "analyzing",
            "completed",
            "failed"
        ],
        default:"uploaded"
    },

    isDeleted:{
        type:Boolean,
        default:false
    }

},
{
    timestamps:true
});

export default mongoose.model("Resume",resumeSchema);