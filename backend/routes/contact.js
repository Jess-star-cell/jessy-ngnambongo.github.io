const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Configuration du transporteur d'email
const transporter = nodemailer.createTransport({
    host: "smtp-mail.outlook.com",
    port: 587,
    secure: false,
    auth: {
        user: "onlinebaruck@outlook.com",
        pass: process.env.EMAIL_PASSWORD
    },
    tls: {
        ciphers:'SSLv3',
        rejectUnauthorized: false
    },
    debug: true
});

// Middleware pour valider les données du formulaire
const validateContactForm = (req, res, next) => {
    const { name, email, subject, message } = req.body;

    // Vérifier que tous les champs sont présents
    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: 'Tous les champs sont obligatoires'
        });
    }

    // Validation simple de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Adresse email invalide'
        });
    }

    // Si tout est valide, on continue
    next();
};

// Route pour gérer les messages de contact
router.post('/', validateContactForm, async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Configuration de l'email
        const mailOptions = {
            from: email,
            to: "onlinebaruck@outlook.com",
            subject: `Nouveau message de ${name}: ${subject}`,
            html: `
                <h2>Nouveau message de contact</h2>
                <p><strong>Nom:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Sujet:</strong> ${subject}</p>
                <h3>Message:</h3>
                <p>${message}</p>
            `
        };

        // Envoi de l'email
        await transporter.sendMail(mailOptions);

        // Sauvegarde du message dans le fichier
        const DATA = path.join(__dirname, '..', 'messages.json');
        
        // Créer le fichier s'il n'existe pas
        if (!fs.existsSync(DATA)) {
            fs.writeFileSync(DATA, '[]', 'utf8');
        }

        // Lire et mettre à jour les messages
        const raw = fs.readFileSync(DATA, 'utf8');
        const messages = JSON.parse(raw);
        messages.push({
            name,
            email,
            subject,
            message,
            date: new Date().toISOString()
        });
        fs.writeFileSync(DATA, JSON.stringify(messages, null, 2), 'utf8');

        // Réponse au client
        res.status(200).json({
            success: true,
            message: 'Votre message a été envoyé avec succès !'
        });

    } catch (error) {
        console.error('Erreur lors du traitement du message:', error);
        res.status(500).json({
            success: false,
            message: 'Une erreur est survenue lors de l\'envoi du message'
        });
    }
});

module.exports = router;