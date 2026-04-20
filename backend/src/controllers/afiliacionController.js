const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const enviarAfiliacion = async (req, res) => {
  const { nombre, apellido, dni, fechaNacimiento, domicilio, telefono, email, empresa, categoria, observaciones } = req.body;

  if (!nombre || !apellido || !dni || !telefono || !email) {
    return res.status(400).json({ error: 'Nombre, apellido, DNI, teléfono y email son requeridos' });
  }

  const htmlEmail = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
      <div style="background: #1a308d; color: white; padding: 24px;">
        <h2 style="margin: 0; font-size: 20px;">Nueva Solicitud de Afiliación</h2>
        <p style="margin: 6px 0 0; opacity: 0.8; font-size: 14px;">Sindicato de Empleados de Comercio de Necochea</p>
      </div>
      <div style="padding: 24px; background: #fff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold; width: 40%;">Nombre completo</td>
            <td style="padding: 10px 8px; color: #111;">${nombre} ${apellido}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">DNI</td>
            <td style="padding: 10px 8px; color: #111;">${dni}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Fecha de nacimiento</td>
            <td style="padding: 10px 8px; color: #111;">${fechaNacimiento || '—'}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Domicilio</td>
            <td style="padding: 10px 8px; color: #111;">${domicilio || '—'}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Teléfono</td>
            <td style="padding: 10px 8px; color: #111;">${telefono}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Email</td>
            <td style="padding: 10px 8px; color: #111;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Empresa / Empleador</td>
            <td style="padding: 10px 8px; color: #111;">${empresa || '—'}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 10px 8px; color: #555; font-weight: bold;">Categoría laboral</td>
            <td style="padding: 10px 8px; color: #111;">${categoria || '—'}</td>
          </tr>
          ${observaciones ? `
          <tr>
            <td style="padding: 10px 8px; color: #555; font-weight: bold; vertical-align: top;">Observaciones</td>
            <td style="padding: 10px 8px; color: #111;">${observaciones}</td>
          </tr>` : ''}
        </table>
      </div>
      <div style="background: #f5f5f5; padding: 14px 24px; font-size: 12px; color: #999;">
        Solicitud recibida el ${new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' })}
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"SEC Necochea Web" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_DESTINO,
      replyTo: email,
      subject: `Nueva solicitud de afiliación - ${nombre} ${apellido}`,
      html: htmlEmail,
    });

    // Email de confirmación al solicitante
    await transporter.sendMail({
      from: `"SEC Necochea" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Recibimos tu solicitud de afiliación - SEC Necochea',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
          <div style="background: #1a308d; color: white; padding: 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">¡Gracias por tu solicitud!</h2>
          </div>
          <div style="padding: 24px; border: 1px solid #ddd; border-top: none; border-radius: 0 0 8px 8px;">
            <p>Hola <strong>${nombre}</strong>,</p>
            <p>Recibimos tu solicitud de afiliación al <strong>Sindicato de Empleados de Comercio de Necochea</strong>.</p>
            <p>En los próximos días nos comunicaremos con vos para completar el proceso de afiliación.</p>
            <p>Si tenés alguna consulta, podés contactarnos por WhatsApp o acercarte a nuestras oficinas.</p>
            <p style="margin-top: 24px; color: #555;">Muchas gracias,<br><strong>SEC Necochea</strong></p>
          </div>
        </div>
      `,
    });

    res.json({ message: 'Solicitud enviada correctamente' });
  } catch (err) {
    console.error('Error al enviar email:', err);
    res.status(500).json({ error: 'Error al enviar el formulario. Intentá de nuevo o contactanos por WhatsApp.' });
  }
};

module.exports = { enviarAfiliacion };
