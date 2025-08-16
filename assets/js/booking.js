(function(){
  const form = document.getElementById('bookingForm');
  const resEl = document.getElementById('result');
  const cfg = window.SEGAPA_CONFIG || {};

  function encodeQuery(q){ return encodeURIComponent(q); }

  function buildWhatsAppURL(values){
    const phone = cfg.ADMIN_WA || '';
    const msg =
`Hai SeGaPa Travel, saya ingin memesan trip:
Nama: ${values.name}
WA: ${values.phone}
Email: ${values.email||'-'}
Trip: ${values.trip}
Tanggal: ${values.date}
Peserta: ${values.pax}
Catatan: ${values.notes||'-'}

Mohon konfirmasi ketersediaan. Terima kasih.`;
    return `https://wa.me/${phone}?text=${encodeQuery(msg)}`;
  }

  async function sendEmail(values){
    try{
      const r = await fetch('send-booking.php', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(values)
      });
      return await r.json();
    }catch(e){
      return {ok:false, error:String(e)};
    }
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    resEl.textContent = 'Mengirim...';
    const fd = new FormData(form);
    const values = Object.fromEntries(fd.entries());
    const wantsEmail = document.getElementById('sendEmail').checked;
    const wantsWA = document.getElementById('openWA').checked;

    if(wantsWA){
      const url = buildWhatsAppURL(values);
      window.open(url, '_blank');
    }

    if(wantsEmail){
      const r = await sendEmail(values);
      if(r.ok){
        resEl.innerHTML = '<div style="color:green">Berhasil mengirim ke email admin.</div>';
      }else{
        resEl.innerHTML = '<div style="color:red">Gagal kirim email: '+(r.error||'unknown')+'</div>';
      }
    }else{
      resEl.innerHTML = '<div style="color:green">Pesan WhatsApp dibuka. Silakan kirim dari aplikasi WA.</div>';
    }
  });

  // Auto fill trip from query param
  const params = new URLSearchParams(window.location.search);
  const trip = params.get("trip");
  if(trip){
    document.getElementById("tripSelect").value = trip;
  }
})();