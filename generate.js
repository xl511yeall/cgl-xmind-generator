#!/usr/bin/env node
/**
 * XMind Generator - 使用官方 XMind SDK 生成思维导图
 * 
 * 使用方法:
 *   node generate.js "根标题" "主题1\n  -子主题1\n  -子主题2\n主题2"
 */

// 预先添加模块路径
const xmindPath = '/tmp/xmind-test/node_modules';
if (!module.paths.includes(xmindPath)) {
    module.paths.unshift(xmindPath);
}

const { Workbook, Topic, Zipper } = require('xmind');
const fs = require('fs');
const path = require('path');

/**
 * 解析文本内容为树结构
 */
function parseContent(text) {
    const lines = text.split('\n').filter(l => l.trim());
    const root = { title: '', children: [] };
    const stack = [{ level: -1, node: root }];
    
    for (const line of lines) {
        const match = line.match(/^(\s*)([-\s]?\s*)(.*)/);
        if (!match) continue;
        
        const indent = match[1].length;
        const title = match[3].trim();
        
        if (!title) continue;
        
        while (stack.length > 1 && stack[stack.length - 1].level >= indent) {
            stack.pop();
        }
        
        const newNode = { title, children: [] };
        stack[stack.length - 1].node.children.push(newNode);
        stack.push({ level: indent, node: newNode });
    }
    
    return root;
}

/**
 * 生成 XMind 文件
 */
async function generateXMind(filename, rootTitle, content) {
    const workbook = new Workbook();
    const sheet = workbook.createSheet(filename, rootTitle);
    const topic = new Topic({sheet});
    
    const parsed = parseContent(content);
    
    for (const node of parsed.children) {
        const childTopic = topic.add({ title: node.title });
        
        const addChildren = (parentTopic, children) => {
            for (const child of children) {
                const subTopic = parentTopic.add({ title: child.title });
                if (child.children && child.children.length > 0) {
                    addChildren(subTopic, child.children);
                }
            }
        };
        
        if (node.children && node.children.length > 0) {
            addChildren(childTopic, node.children);
        }
    }
    
    const outputPath = path.join(process.env.HOME || '/Users/mac', '.openclaw/workspace', `${filename}.xmind`);
    const dir = path.dirname(outputPath);
    
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    
    const zipper = new Zipper({ path: dir, workbook, filename });
    
    return new Promise((resolve, reject) => {
        zipper.save().then(status => {
            if (status) resolve(outputPath);
            else reject(new Error('保存失败'));
        });
    });
}

// 主程序
const args = process.argv.slice(2);

if (args.length < 2) {
    console.log('=== XMind Generator ===');
    console.log('用法: node generate.js "文件名" "根标题" "内容"');
    process.exit(1);
}

const filename = args[0];
const rootTitle = args[1];
const content = args.slice(2).join('\n') || '';

async function main() {
    try {
        let contentText = content;
        if (!contentText) {
            contentText = await new Promise((resolve) => {
                let data = '';
                process.stdin.on('data', chunk => data += chunk);
                process.stdin.on('end', () => resolve(data));
            });
        }
        
        const outputPath = await generateXMind(filename, rootTitle, contentText);
        console.log(`✅ XMind 文件已创建: ${outputPath}`);
    } catch (err) {
        console.error('❌ 错误:', err.message);
        process.exit(1);
    }
}

main();
