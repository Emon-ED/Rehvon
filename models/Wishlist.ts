import mongoose, { Schema, Document } from "mongoose";

export interface IWishlistDoc extends Document {
  sessionId: string;
  products: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const WishlistSchema = new Schema<IWishlistDoc>(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
    },
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
  },
  { timestamps: true }
);

WishlistSchema.index({ sessionId: 1 });

export default mongoose.models.Wishlist ||
  mongoose.model<IWishlistDoc>("Wishlist", WishlistSchema);
