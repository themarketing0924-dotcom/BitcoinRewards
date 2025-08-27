import React from 'react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* 회사 */}
        <div>
          <h4 className="font-bold mb-3">회사</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">쇼핑</a></li>
            <li><a href="/blog" className="hover:underline" data-testid="link-blog">블로그</a></li>
            <li><a href="/help" className="hover:underline" data-testid="link-help">도움말</a></li>
            <li><a href="mailto:support@bitback.com" className="hover:underline">문의하기</a></li>
          </ul>
        </div>

        {/* 법적 고지 */}
        <div>
          <h4 className="font-bold mb-3">법적 고지</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/terms" className="hover:underline" data-testid="link-terms">이용약관</a></li>
            <li><a href="/privacy" className="hover:underline" data-testid="link-privacy">개인정보 보호정책</a></li>
            <li><a href="/cookies" className="hover:underline" data-testid="link-cookies">쿠키 정책</a></li>
          </ul>
        </div>

        {/* 앱 다운로드 */}
        <div className="col-span-2 md:col-span-1">
          <h4 className="font-bold mb-3">앱 다운로드</h4>
          <div className="flex flex-col space-y-3">
            <a href="#" className="block">
              <img src="/attached_assets/appstore.png" alt="App Store" className="h-10" />
            </a>
            <a href="#" className="block">
              <img src="/attached_assets/googleplay.png" alt="Google Play" className="h-10" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 text-center py-4 text-xs text-gray-500">
        © 2025 BitBack. All rights reserved.
      </div>
    </footer>
  );
}
