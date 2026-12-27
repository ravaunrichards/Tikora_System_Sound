let context;
export async function previewTone({frequency=660,duration=0.16,waveform='sine',gain=0.12}={}) {
 const AudioContextClass=globalThis.AudioContext||globalThis.webkitAudioContext;
 if(!AudioContextClass) throw new Error('Web Audio is unavailable on this device');
 context??=new AudioContextClass(); if(context.state==='suspended') await context.resume();
 const oscillator=context.createOscillator(), volume=context.createGain(), now=context.currentTime;
 oscillator.type=['sine','triangle','square','sawtooth'].includes(waveform)?waveform:'sine';
 oscillator.frequency.setValueAtTime(Math.max(40,Math.min(4000,frequency)),now);
 volume.gain.setValueAtTime(0,now); volume.gain.linearRampToValueAtTime(Math.max(0,Math.min(.3,gain)),now+.012);
 volume.gain.exponentialRampToValueAtTime(.0001,now+Math.max(.05,duration));
 oscillator.connect(volume);volume.connect(context.destination);oscillator.start(now);oscillator.stop(now+Math.max(.05,duration)+.02);
}
