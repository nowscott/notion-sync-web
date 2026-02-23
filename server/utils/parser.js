import { markdownToBlocks } from '@tryfabric/martian';

/**
 * Parses chat content and converts it to Notion blocks.
 * @param {string} content - The raw chat content.
 * @returns {Array} - Array of Notion blocks.
 */
export const parseChatContent = (content) => {
  if (typeof content !== 'string') {
    throw new Error('Content must be a string');
  }

  // Convert markdown to blocks
  let blocks = markdownToBlocks(content);

  // Post-process blocks to handle math formulas
  blocks = processMathBlocks(blocks);

  return blocks;
};

/**
 * Post-process blocks to identify and convert math formulas.
 * Handles block math ($$...$$) and inline math ($...$).
 */
const processMathBlocks = (blocks) => {
  return blocks.map(block => {
    if (block.type === 'paragraph') {
      const richText = block.paragraph.rich_text;

      // Case 1: Martian parsed it as an 'equation' rich text object already
      // If the paragraph contains ONLY one equation object, promote it to an Equation Block
      if (richText.length === 1 && richText[0].type === 'equation') {
        return {
          object: 'block',
          type: 'equation',
          equation: {
            expression: richText[0].equation.expression
          }
        };
      }

      // Case 2: Martian parsed it as 'text', but it looks like $$...$$
      if (richText.length === 1 && richText[0].type === 'text') {
        const text = richText[0].text.content.trim();
        if (text.startsWith('$$') && text.endsWith('$$') && text.length > 4) {
          const expression = text.slice(2, -2).trim();
          return {
            object: 'block',
            type: 'equation',
            equation: {
              expression: expression
            }
          };
        }
      }
      
      // Handle inline math in paragraph text nodes
      // We need to split text nodes by $...$
      // Only do this if we haven't already promoted it to a block
      block.paragraph.rich_text = processInlineMath(richText);
    }
    
    // Process children recursively if any (e.g. lists, quotes)
    if (block[block.type].children) {
      block[block.type].children = processMathBlocks(block[block.type].children);
    }

    return block;
  });
};

/**
 * Process rich text array to handle inline math ($...$)
 */
const processInlineMath = (richTextArray) => {
  const newRichText = [];

  for (const rt of richTextArray) {
    if (rt.type !== 'text') {
      newRichText.push(rt);
      continue;
    }

    const content = rt.text.content;
    // Regex for inline math: $...$ (not preceded by backslash)
    // Simple version: \$([^$]+)\$
    // Note: We need to be careful not to match $$...$$ if it wasn't caught before, 
    // but usually $$ is handled at block level or different logic.
    // For inline, we assume single $.
    
    const parts = content.split(/(\$[^$]+\$)/g);

    for (const part of parts) {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const expression = part.slice(1, -1);
        newRichText.push({
          type: 'equation',
          equation: {
            expression: expression
          },
          annotations: rt.annotations // Preserve annotations if any
        });
      } else if (part.length > 0) {
        newRichText.push({
          type: 'text',
          text: {
            content: part,
            link: rt.text.link
          },
          annotations: rt.annotations
        });
      }
    }
  }

  return newRichText;
};

/**
 * Extract title from content if possible, otherwise return default.
 * @param {string} content 
 * @returns {string}
 */
export const extractTitle = (content) => {
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith('# ')) {
      return line.substring(2).trim();
    } else if (line.startsWith('## ')) {
      return line.substring(3).trim();
    }
  }
  return 'New Chat Sync';
};
