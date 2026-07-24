import React, { useEffect, useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Share2, Download, CreditCard, IndianRupee } from 'lucide-react';
import { repo } from '../db/repository';

export default function QrShare() {
  const [profile, setProfile] = useState<any>(null);
  const [tab, setTab] = useState<'biz'|'pay'>('biz');
  const [payAmount, setPayAmount] = useState('');
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    repo.getBusinessProfile().then(setProfile);
  }, []);

  if (!profile) return <div className="p-4">Loading...</div>;

  const bizPayload = JSON.stringify({
    type: 'business_card',
    name: profile.name,
    phone: profile.phone,
    upiId: profile.upiId
  });

  const payPayload = profile.upiId ? `upi://pay?pa=${profile.upiId}&pn=${encodeURIComponent(profile.name)}${payAmount ? `&am=${payAmount}` : ''}&cu=INR` : '';

  const handleDownload = () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 80;
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        ctx.fillStyle = 'black';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(profile.name, canvas.width / 2, canvas.height - 30);
        ctx.font = '14px sans-serif';
        ctx.fillText(tab === 'biz' ? 'Scan to save contact' : 'Scan to pay via UPI', canvas.width / 2, canvas.height - 10);
      }

      const a = document.createElement('a');
      a.download = `${profile.name}_QR.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.name,
          text: tab === 'biz' ? `Save ${profile.name}'s contact card` : `Pay ${profile.name} via UPI`,
          url: tab === 'pay' ? payPayload : window.location.origin
        });
      } catch (err) {
        console.error(err);
      }
    } else {
      handleDownload();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
        <h1 className="text-lg font-bold text-gray-900 mb-3">Share QR</h1>
        <div className="flex border-b border-gray-200">
          <button onClick={() => setTab('biz')} className={`flex-1 py-2 text-sm font-medium flex items-center justify-center ${tab === 'biz' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>
            <CreditCard size={16} className="mr-2" /> Business Card
          </button>
          <button onClick={() => setTab('pay')} className={`flex-1 py-2 text-sm font-medium flex items-center justify-center ${tab === 'pay' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>
            <IndianRupee size={16} className="mr-2" /> Payment
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col items-center">
        {tab === 'pay' && !profile.upiId ? (
          <div className="text-center text-gray-500 mt-10">
            <p className="mb-4">No UPI ID set for this business.</p>
            <p className="text-sm">Go to Settings to add your UPI ID to generate Payment QRs.</p>
          </div>
        ) : (
          <>
            {tab === 'pay' && (
              <div className="w-full max-w-xs mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1 text-center">Amount (Optional)</label>
                <input
                  type="number"
                  placeholder="Leave empty for any amount"
                  value={payAmount}
                  onChange={e => setPayAmount(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg text-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center" ref={qrRef}>
              <div className="mb-4 text-center">
                <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
                {tab === 'biz' && <p className="text-sm text-gray-500">{profile.phone}</p>}
                {tab === 'pay' && <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">UPI: {profile.upiId}</p>}
              </div>

              <div className="bg-white p-2 rounded-xl shadow-inner border border-gray-100">
                <QRCodeSVG
                  value={tab === 'biz' ? bizPayload : payPayload}
                  size={200}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="mt-4 text-center text-sm font-medium text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full">
                {tab === 'biz' ? 'Scan to save contact' : 'Scan to pay via UPI'}
              </div>
            </div>

            <div className="w-full max-w-xs mt-8 grid grid-cols-2 gap-3">
              <button onClick={handleDownload} className="flex items-center justify-center space-x-2 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium shadow-sm hover:bg-gray-50">
                <Download size={18} /> <span>Save Image</span>
              </button>
              <button onClick={handleShare} className="flex items-center justify-center space-x-2 py-3 bg-indigo-600 rounded-xl text-white font-medium shadow-sm hover:bg-indigo-700">
                <Share2 size={18} /> <span>Share</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
