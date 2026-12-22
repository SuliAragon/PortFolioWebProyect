// Synthesized Foley. Every voice is routed through the same mute switch.
function makeFoley(ctx){
  const output=ctx.createGain(),noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
  output.connect(ctx.destination)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  function voice(hz,end,len,level,delay=0,wave='noise',filter=0){
    const t=ctx.currentTime+delay,env=ctx.createGain(),isNoise=wave==='noise'
    const src=isNoise?ctx.createBufferSource():ctx.createOscillator()
    if(isNoise)src.buffer=noise
    else src.type=wave
    let param=src.frequency
    if(isNoise||filter){
      const f=ctx.createBiquadFilter()
      f.type=isNoise?'bandpass':'lowpass';f.Q.value=isNoise?1.5:.65
      f.frequency.value=filter||hz;src.connect(f);f.connect(env)
      if(isNoise)param=f.frequency
    }else src.connect(env)
    param.setValueAtTime(hz,t);param.exponentialRampToValueAtTime(end,t+len*.85)
    env.gain.setValueAtTime(.0001,t)
    env.gain.exponentialRampToValueAtTime(level,t+Math.min(len*.19,.045))
    env.gain.exponentialRampToValueAtTime(.0001,t+len)
    env.connect(output);src.start(t);src.stop(t+len+.01)
  }
  const effects={
    bell(){for(const f of [1650,2478,3900])voice(f,f*.98,.22,.012,0,'sine')},
    pet(){voice(1700,420,.53,.093);voice(171,126,.64,.04,.05,'sine')},
    huff(){voice(670,285,.58,.41);voice(130,89,.38,.04,0,'triangle')},
    sneeze(){voice(900,2450,.29,.12);voice(2450,334,.48,.42,.29);voice(270,109,.22,.09,.3,'sawtooth',750)},
    bark(){voice(196,392,.087,.103,0,'sawtooth',1490);voice(387,109,.264,.14,.052,'sawtooth',1250);voice(980,275,.32,.23,.05)},
    yawn(){voice(132,303,1.08,.085,0,'triangle',520);voice(279,91,1.43,.09,.7,'triangle',480);voice(760,248,1.76,.19,.41)},
    pant(){for(let i=0;i<2;i++){voice(1090,394,.371,.21,i*.36);voice(395,862,.201,.084,i*.36+.19)}},
    photo(){voice(2400,460,.1,.33);voice(1430,380,.16,.28,.099)},
    shake(){for(let i=0;i<5;i++)voice(630,1130,.162,.13,i*.115)}
  }
  return {play:key=>effects[key]?.(),mute:value=>output.gain.setTargetAtTime(value?0:1,ctx.currentTime,.01)}
}
