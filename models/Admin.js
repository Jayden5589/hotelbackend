import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema(
    {
        username:{
            type: String,
            required: true,
            unique: true,
            default: "admin"
        },
        password:{
            type: String,
            required: true,
            default: "admin123"
        },
        name:{
            type: String,
            required: true,
            default: "Super Admin"
        }
    },
    {
        timestamps:true,
        toJSON:{
            virtuals:true,
            transform: function(doc, ret){
                ret.id = ret._id.toString();
                return ret;
            }
        },
        toObject: {virtuals:true}
    }
)

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;