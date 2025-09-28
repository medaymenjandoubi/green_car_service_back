const Message = require("../models/Message");

exports.createMessage = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      activity,
      subject,
      description,
      rgpdConsent,
    } = req.body;

    // Validation de base
    if (
      !fullName ||
      !phone ||
      !email ||
      !activity ||
      !subject ||
      !description ||
      rgpdConsent !== true
    ) {
      return res.status(400).json({ error: "Tous les champs sont requis" });
    }

    // Création du message
    const newMessage = new Message({
      fullName,
      phone,
      email,
      activity,
      subject,
      description,
      rgpdConsent,
    });

    await newMessage.save();

    res.status(201).json({ message: "Message envoyé avec succès" });
  } catch (error) {
    console.error("Erreur lors de l'envoi du message :", error);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
};
