import { ADSENSE_CLIENT } from '../site.config.mjs';

// 애드센스 판매자 확인 파일. ADSENSE_CLIENT('ca-pub-...')에서 pub- 번호를 꺼내 만든다.
export function GET() {
  const pub = ADSENSE_CLIENT.replace(/^ca-/, '');
  const body = pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense publisher ID not set yet\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
