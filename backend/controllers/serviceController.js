import Service from "../models/Service.js";

// ✅ Get all services
export const getServices = async (req, res) => {
  try {
    const { category, featured, limit = 20 } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (featured === "true") filter.isFeatured = true;

    const services = await Service.find(filter)
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    res.json(services);
  } catch (err) {
    console.error("Error fetching services:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single service by slug or ID
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findOne({
      $or: [{ _id: id }, { slug: id }],
    });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (err) {
    console.error("Error fetching service:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Create service
export const createService = async (req, res) => {
  try {
    const data = req.body;

    // Generate slug
    if (!data.slug && data.name) {
      data.slug = data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }

    const service = await Service.create(data);
    res.status(201).json(service);
  } catch (err) {
    console.error("Error creating service:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Update service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body;

    const service = await Service.findByIdAndUpdate(id, update, { new: true });
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (err) {
    console.error("Error updating service:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Delete service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndDelete(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json({ message: "Service deleted successfully" });
  } catch (err) {
    console.error("Error deleting service:", err);
    res.status(500).json({ message: err.message });
  }
};
