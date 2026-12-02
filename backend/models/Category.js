// import mongoose from "mongoose";

// const { Schema, model } = mongoose;

// const CategorySchema = new Schema(
//   {
//     name: { type: String, required: true, unique: true, trim: true },
//     slug: { type: String, required: true, unique: true, trim: true },
//   },
//   { timestamps: true },
// );

// export default model("Category", CategorySchema);

//

import mongoose from "mongoose";

const { Schema, model } = mongoose;

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

export default model("Category", CategorySchema);
