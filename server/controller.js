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

    // Notion API limits blocks to 100 per request
    // We need to chunk the blocks if there are more than 100
    const chunkSize = 100;
    const chunks = [];
    for (let i = 0; i < blocks.length; i += chunkSize) {
      chunks.push(blocks.slice(i, i + chunkSize));
    }
    
    // 1. Create a new page with the first chunk of blocks (or empty if no blocks)
    // The first chunk is used in the initial create call
    const firstChunk = chunks.length > 0 ? chunks[0] : [];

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
      children: firstChunk,
    });

    // 2. If there are more chunks, append them to the newly created page
    if (chunks.length > 1) {
      const newPageId = response.id;
      
      // Process remaining chunks sequentially to maintain order
      for (let i = 1; i < chunks.length; i++) {
        await notion.blocks.children.append({
          block_id: newPageId,
          children: chunks[i],
        });
      }
    }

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
