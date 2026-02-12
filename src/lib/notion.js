const { Client } = require("@notionhq/client");
const { Resend } = require("resend");

// 這是後端整合邏輯的草稿
const notion = new Client({ auth: process.env.NOTION_TOKEN });
const resend = new Resend(process.env.RESEND_API_KEY);

const DATABASE_ID = process.env.NOTION_DATABASE_ID;

async function getTasks() {
    const response = await notion.databases.query({
        database_id: DATABASE_ID,
    });
    return response.results.map(page => ({
        id: page.id,
        title: page.properties.Name.title[0]?.plain_text,
        status: page.properties.Status.select.name,
        type: page.properties.Type.select.name,
        approved: page.properties.Approved.checkbox,
        description: page.properties.Description.rich_text[0]?.plain_text,
    }));
}

async function updateTaskStatus(taskId, status) {
    await notion.pages.update({
        page_id: taskId,
        properties: {
            Status: { select: { name: status } },
        },
    });

    if (status === '已完成') {
        await sendNotification(taskId);
    }
}

async function sendNotification(taskId) {
    // 寄送 Email 通知
    await resend.emails.send({
        from: 'Agent <onboarding@resend.dev>',
        to: 'i300800@gmail.com', // 預設使用使用者的 Email
        subject: '任務完成通知',
        html: `<p>任務 <strong>${taskId}</strong> 已順利完成！</p>`,
    });
}

module.exports = { getTasks, updateTaskStatus };
