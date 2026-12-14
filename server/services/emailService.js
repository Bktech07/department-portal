
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

// Escape user-provided content before inserting it into HTML.
const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

exports.sendRequestConfirmation = async ({
    studentName,
    studentEmail,
    reference
}) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY is not configured");
    }

    const safeName = escapeHtml(studentName);
    const safeReference = escapeHtml(reference);

    const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM || "Department Portal <onboarding@resend.dev>",
        to: [studentEmail],
        subject: "Your Department Portal Request Confirmation",

        text: `
Dear ${studentName},

Your request has been successfully submitted.

Your tracking reference is: ${reference}

Please keep this reference safe. You will need it to track
the progress of your request through the Department Portal.

Thank you,
Department Administration
        `,

        html: `
        <div style="font-family:Arial,sans-serif;
                    max-width:600px;margin:auto;
                    padding:25px;color:#334155;">

            <h2 style="color:#1d4ed8;">
                Department Portal
            </h2>

            <h3>Request Submitted Successfully</h3>

            <p>Dear ${safeName},</p>

            <p>
                Your request has been successfully submitted
                to the department.
            </p>

            <div style="background:#eff6ff;
                        padding:20px;
                        border-radius:8px;
                        text-align:center;">

                <p>Your tracking reference:</p>

                <h2 style="color:#1d4ed8;
                           letter-spacing:2px;">
                    ${safeReference}
                </h2>
            </div>

            <p>
                Keep this reference safe. You will need it
                together with your email address to track
                your request.
            </p>

            <p>Thank you.</p>

            <strong>Department Administration</strong>
        </div>
        `
    });

    if (error) {
        throw new Error(error.message || "Email delivery failed");
    }

    console.log("Confirmation email accepted by Resend:", data.id);

    return data;
};
