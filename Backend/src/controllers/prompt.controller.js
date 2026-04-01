const promptModel = require("../models/prompt.model");

/* Create Prompt /api/prompts */
async function createPrompt(req, res) {
  const user = req.user;
  const {
    prompt: { title, content },
    tags,
    visibility,
  } = req.body;

  if (!title || !content || !tags || !visibility) {
    return res.status(400).json({ message: "Bad Request!" });
  }

  try {
    const prompt = await promptModel.create({
      user: user._id,
      prompt: {
        title,
        content,
      },
      tags,
      visibility,
    });
    res.status(201).json({
      message: "Prompt Created Successfully!",
      prompt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

/* Get Prompt Public /api/prompts/public */
async function getPrompt(req, res) {
  try {
    const prompts = await promptModel
      .find({
        visibility: "public",
      })
      .select("-__v -_id -user")
      .lean();
    res.status(200).json({
      message: "Prompt Fetched Successfully!",
      prompts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

/* Get Prompt Pvt. /api/prompts/my */
async function getMyPrompt(req, res) {
  const user = req.user;
  try {
    const prompts = await promptModel
      .find({ user: user._id })
      .select("-__v -_id -user")
      .lean();
    if (!prompts) {
      return res.status(404).json({
        message: "Prompt does not exist!",
      });
    } else {
      return res.status(200).json({
        message: "Prompt Fetched Successfully!",
        prompts,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

/* Get Specific Prompt /api/prompts/:id*/
async function getSpecificPrompt(req, res) {
  const { id } = req.params;
  const user = req.user;
  try {
    const prompt = await promptModel.findById(id).select("-__v").lean();
    if (!prompt) {
      return res.status(404).json({
        message: "Prompt does not exist!",
      });
    } else if (prompt.visibility === "public") {
      return res.status(200).json({
        message: "Prompt Fetched Successfully!",
        prompt,
      });
    } else if (prompt.visibility === "private") {
      if (!user) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      } else if (user._id.toString() !== prompt.user.toString()) {
        return res.status(403).json({
          message: "Forbidden",
        });
      } else {
        return res.status(200).json({
          message: "Prompt Fetched Successfully!",
          prompt,
        });
      }
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

/* PATCH Specific Prompt /api/prompts/:id */
async function updatePrompt(req, res) {
  const user = req.user;
  const { id } = req.params;
  const { title, content, visibility } = req.body;
  try {
    const existingPrompt = await promptModel.findById(id).select("-__v");

    if (!existingPrompt) {
      return res.status(404).json({
        message: "Prompt does not exist!",
      });
    } else if (user._id.toString() !== existingPrompt.user) {
      return res.status(403).json({
        message: "Access denied",
      });
    } else {
      if (title !== undefined) existingPrompt.prompt.title = title;
      if (content !== undefined) existingPrompt.prompt.content = content;
      if (visibility !== undefined) existingPrompt.visibility = visibility;
      await existingPrompt.save();
    }
    res.status(200).json({
      message: "Prompt Updated Successfully!",
      existingPrompt,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

/* Delete Specific Prompt /api/prompts/:id */
async function deletePrompt(req, res) {
  const user = req.user;
  const { id } = req.params;
  try {
    await promptModel
      .findOneAndDelete({ _id: id, user: user._id })
      .select("-__v -_id -user");

    res.status(200).json({
      message: "Prompt Deleted Successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  createPrompt,
  getPrompt,
  getMyPrompt,
  getSpecificPrompt,
  updatePrompt,
  deletePrompt,
};
