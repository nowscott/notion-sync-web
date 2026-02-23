import { parseChatContent } from '../utils/parser.js';

describe('parseChatContent', () => {
  it('should parse simple text', () => {
    const content = 'Hello world';
    const blocks = parseChatContent(content);
    expect(blocks).toBeDefined();
    expect(Array.isArray(blocks)).toBe(true);
    expect(blocks.length).toBeGreaterThan(0);
    expect(blocks[0].paragraph.rich_text[0].text.content).toBe('Hello world');
  });

  it('should parse markdown headers', () => {
    const content = '# Header 1';
    const blocks = parseChatContent(content);
    expect(blocks[0].heading_1).toBeDefined();
    expect(blocks[0].heading_1.rich_text[0].text.content).toBe('Header 1');
  });

  it('should throw error for non-string input', () => {
    expect(() => parseChatContent(123)).toThrow('Content must be a string');
  });

  it('should parse math formulas', () => {
    // Testing block math
    const blockMath = '$$E=mc^2$$';
    const blockBlocks = parseChatContent(blockMath);
    
    // Check if it's parsed as equation
    const equationBlock = blockBlocks.find(b => b.equation);
    expect(equationBlock).toBeDefined();
    expect(equationBlock.equation.expression).toContain('E=mc^2');
  });
});
