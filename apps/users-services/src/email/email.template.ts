export interface UserCreatedTemplateData {
    appName: string;
    id: string;
    name: string;
    email: string;
    createdAt: string;
};

const escapeHtml = (value: string) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const userCreatedTemplate = (data: UserCreatedTemplateData) => {

    const appName = escapeHtml(data.appName);

    const id = escapeHtml(data.id);

    const name = escapeHtml(data.name);

    const email = escapeHtml(data.email);

    const createdAt = escapeHtml(data.createdAt);

    const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="color-scheme" content="dark" />
                <meta name="supported-color-schemes" content="dark" />
                <title>New User Created</title>
            </head>
            <body bgcolor="#000000" style="margin:0;padding:0;background:#000000;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Geist',Helvetica,Arial,sans-serif;">
                <table width="100%" cellpadding="0" cellspacing="0" bgcolor="#000000" style="background:#000000;padding:40px 16px;">
                    <tr>
                        <td align="center">
                            <table width="560" cellpadding="0" cellspacing="0" style="max-width:100%;">

                                <!-- Header -->
                                <tr>
                                    <td style="padding:0 0 24px 0;color:#ededed;font-size:16px;font-weight:600;letter-spacing:-0.2px;">
                                        <span style="color:#ffffff;">&#9650;</span>&nbsp;&nbsp;${appName}
                                    </td>
                                </tr>

                                <!-- Card -->
                                <tr>
                                    <td bgcolor="#0a0a0a" style="background:#0a0a0a;border:1px solid #333333;border-radius:8px;padding:32px;">

                                        <p style="margin:0 0 16px 0;">
                                            <span style="display:inline-block;background:#000000;border:1px solid #333333;border-radius:999px;padding:4px 12px;color:#50e3c2;font-size:12px;font-weight:500;">
                                                &#9679;&nbsp;New signup
                                            </span>
                                        </p>

                                        <h1 style="margin:0 0 8px 0;font-size:24px;font-weight:600;letter-spacing:-0.5px;color:#ededed;">
                                            New user created
                                        </h1>
                                        <p style="margin:0 0 28px 0;color:#a1a1a1;font-size:14px;line-height:22px;">
                                            A new user has just signed up. Here are the details.
                                        </p>

                                        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-collapse:collapse;border-top:1px solid #333333;">
                                            <tr>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#a1a1a1;width:110px;">Name</td>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#ededed;font-weight:500;">${name}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#a1a1a1;">Email</td>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#ededed;">${email}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#a1a1a1;">User ID</td>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;">
                                                    <span style="background:#111111;border:1px solid #333333;border-radius:6px;padding:3px 8px;color:#ededed;font-family:'SFMono-Regular',Menlo,Consolas,'Geist Mono',monospace;font-size:12px;">${id}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#a1a1a1;">Created at</td>
                                                <td style="padding:14px 0;border-bottom:1px solid #333333;color:#ededed;">${createdAt}</td>
                                            </tr>
                                        </table>

                                    </td>
                                </tr>

                                <!-- Footer -->
                                <tr>
                                    <td style="padding:24px 4px 0 4px;color:#666666;font-size:12px;line-height:20px;">
                                        This is an automated message from ${appName}.
                                    </td>
                                </tr>

                            </table>
                        </td>
                    </tr>
                </table>
            </body>
            </html>`;

    const text = [
        "New User Created",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `User ID: ${data.id}`,
        `Created at: ${data.createdAt}`
    ].join("\n");

    return { html, text };

};