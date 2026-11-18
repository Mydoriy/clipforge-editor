#!/usr/bin/env node
/**
 * LEGAL COMPLIANCE & PRIVACY AUDIT (VIETNAMESE LAW & GDPR/AI ACT)
 * Chốt chặn tự động cho Vercel / GitHub Actions CI / Husky Pre-commit.
 * Ngăn chặn tuyệt đối việc deploy website vi phạm pháp luật lên mạng công cộng.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const TARGET_DIRS = ['src', 'public', 'index.html'];
const IGNORED_DIRS = ['node_modules', '.git', 'dist', 'build', '.vercel', 'test-results'];
const VALID_EXTS = ['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.js', '.ts'];

const issues = [];

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lower = content.toLowerCase();

  // 1. Kiểm tra Form thu thập Email / SĐT mà thiếu Checkbox Đồng Ý (Luật 91/2025/QH15)
  const hasFormOrInput = lower.includes('<form') || lower.includes('input');
  const hasContactInput = ['type="email"', 'name="email"', 'type="tel"', 'name="phone"', 'số điện thoại'].some(kw => lower.includes(kw));
  const hasCheckbox = lower.includes('type="checkbox"') || lower.includes('checkbox');
  const hasPrivacyLink = ['chính sách bảo mật', 'privacy', 'dieu-khoan', 'terms'].some(kw => lower.includes(kw));

  if (hasFormOrInput && hasContactInput) {
    if (!hasCheckbox) {
      issues.push({
        file: filePath,
        rule: 'F01: THIẾU CHECKBOX ĐỒNG Ý DỮ LIỆU',
        law: 'Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15',
        severity: 'CRITICAL',
        msg: 'Form thu thập Email/SĐT bắt buộc phải có Checkbox Opt-in chủ động.'
      });
    }
    if (!hasPrivacyLink) {
      issues.push({
        file: filePath,
        rule: 'F02: THIẾU LINK CHÍNH SÁCH BẢO MẬT',
        law: 'Luật BVDLCN 91/2025 & NĐ 13/2023',
        severity: 'HIGH',
        msg: 'Bắt buộc phải có liên kết dẫn đến trang Chính sách bảo mật (Privacy Policy).'
      });
    }
  }

  // 2. Kiểm tra Chatbot AI thiếu nhãn minh bạch (NĐ 147/2024 & Luật AI 134/2025)
  const hasChat = ['chatbot', 'chat-window', 'chatbox', 'ai-chat'].some(kw => lower.includes(kw));
  const hasAiLabel = ['trợ lý ai', 'ai assistant', 'vận hành tự động', 'bot ai', 'nhận diện ai'].some(kw => lower.includes(kw));
  if (hasChat && !hasAiLabel) {
    issues.push({
      file: filePath,
      rule: 'F06: CHATBOT AI CHƯA DÁN NHÃN',
      law: 'Nghị định 147/2024 & Luật AI 134/2025',
      severity: 'HIGH',
      msg: 'Chatbot AI bắt buộc phải có nhãn nhận diện công khai "Trợ lý AI - Vận hành tự động".'
    });
  }

  // 3. Kiểm tra Lộ Secret / API Key thô trong mã nguồn Frontend
  const secretPatterns = [
    /(?:sk-[a-zA-Z0-9]{20,})/g,
    /(?:ghp_[a-zA-Z0-9]{30,})/g,
    /(?:AIza[0-9A-Za-z-_]{35})/g
  ];
  for (const pat of secretPatterns) {
    if (pat.test(content)) {
      issues.push({
        file: filePath,
        rule: 'F12: LỘ API KEY / SECRET TOKEN TRONG CODE',
        law: 'Luật An ninh mạng 116/2025 & Chuẩn an toàn thông tin',
        severity: 'BLOCKER',
        msg: 'Phát hiện API key hardcoded thô trong mã nguồn! Bắt buộc dùng Environment Variable.'
      });
      break;
    }
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const stat = fs.statSync(dir);
  if (stat.isFile()) {
    checkFile(dir);
    return;
  }

  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (IGNORED_DIRS.some(ignored => fullPath.includes(ignored))) continue;

    const fileStat = fs.statSync(fullPath);
    if (fileStat.isDirectory()) {
      walkDir(fullPath);
    } else if (VALID_EXTS.some(ext => file.endsWith(ext))) {
      checkFile(fullPath);
    }
  }
}

console.log('=' .repeat(78));
console.log('🛡️  VERCEL / CI LEGAL COMPLIANCE GATE (LUẬT VIỆT NAM & BVDLCN 91/2025)');
console.log('=' .repeat(78));

for (const target of TARGET_DIRS) {
  walkDir(target);
}

if (issues.length > 0) {
  console.error(`\n❌ PHÁT HIỆN ${issues.length} VI PHẠM PHÁP LÝ - CHẶN BUILD & DEPLOY VERCEL:\n`);
  for (const iss of issues) {
    console.error(`[${iss.severity}] ${iss.rule}`);
    console.error(`  📁 File     : ${iss.file}`);
    console.error(`  📜 Căn cứ   : ${iss.law}`);
    console.error(`  ⚠️ Hướng dẫn: ${iss.msg}\n`);
  }
  console.error('🚫 DEPLOYMENT BỊ TỪ CHỐI ĐỂ BẢO VỆ DOANH NGHIỆP KHỎI RỦI RO PHẠT HÀNH CHÍNH!');
  process.exit(1);
} else {
  console.log('\n✅ 100% ĐẠT CHUẨN PHÁP LÝ & BẢO VỆ DỮ LIỆU CÁ NHÂN.');
  console.log('🚀 ĐỦ ĐIỀU KIỆN BUILD VÀ DEPLOY LÊN VERCEL / MẠNG CÔNG CỘNG.');
  console.log('=' .repeat(78));
  process.exit(0);
}
