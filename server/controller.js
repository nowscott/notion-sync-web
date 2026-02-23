import { Client } from '@notionhq/client';
import { parseChatContent, extractTitle } from './utils/parser.js';

export const syncToNotion = async (req, res) => {
  const { token, pageId, content } = req.body;

  if (!token || !pageId || !content) {
    return res.status(400).json({ error: 'Missing required fields: token, pageId, content' });
  }

  try {
    const notion = new Client({ auth: token });
    const blocks = parseChatContent(content);
    const title = extractTitle(content);
    
    // Create a new page under the specified parent pageId
    const response = await notion.pages.create({
      parent: {
        page_id: pageId,
      },
      properties: {
        title: [
          {
            text: {
              content: title,
            },
          },
        ],
      },
      children: blocks,
    });

    res.status(200).json({ success: true, data: response });
  } catch (error) {
    console.error('Notion Sync Error:', error);
    if (error.status === 401) {
      return res.status(401).json({ error: 'Invalid Notion Token' });
    } else if (error.status === 404) {
      return res.status(404).json({ error: 'Parent Page not found or invalid Page ID' });
    }
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
};
