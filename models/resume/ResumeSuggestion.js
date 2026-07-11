import mongoose from "mongoose";

const suggestionSchema=new mongoose.Schema({

    analysis:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"ResumeAnalysis"
    },

    section:{
        type:String
    },

    issue:{
        type:String
    },

    suggestion:{
        type:String
    },

    improvedVersion:{
        type:String
    },

    priority:{
        type:String,
        enum:[
            "low",
            "medium",
            "high"
        ]
    }

},{
timestamps:true
});

export default mongoose.model(
"ResumeSuggestion",
suggestionSchema
);