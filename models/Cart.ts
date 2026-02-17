import mongoose, { Schema, Document } from "mongoose";

export interface ICartDoc extends Document {
  sessionId: string;
  items: {
    product: mongoose.Types.ObjectId;
    quantity: number;
    size: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const CartSchema = new Schema<ICartDoc>(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
    },
    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
        size: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

CartSchema.index({ sessionId: 1 });

export default mongoose.models.Cart ||
  mongoose.model<ICartDoc>("Cart", CartSchema);
