// Closed, single-reaction stoichiometric helper; not a prediction of kinetics.
export function createExtentModel(spec) {
  if (spec.reactions.length !== 1) throw Error("Single reaction only");
  const reaction = spec.reactions[0], nu = reaction.stoichiometry;
  const initial = Object.fromEntries(spec.species.map(s => [s.id, s.initial]));
  if(!Object.values(initial).every(n=>Number.isFinite(n)&&n>=0) ||
     !Object.entries(nu).every(([k,v])=>k in initial&&Number.isFinite(v)&&v!==0))
    throw Error("Invalid species or amount");
  const forward = Object.entries(nu).filter(([,v])=>v<0);
  const reverse = Object.entries(nu).filter(([,v])=>v>0);
  if(!forward.length||!reverse.length) throw Error("Invalid reaction");
  const upper = Math.min(...forward.map(([k,v])=>initial[k]/-v));
  const lower = reaction.reversible ? -Math.min(...reverse.map(([k,v])=>initial[k]/v)) : 0;
  let extent=0, time=0;
  const state=()=>({time, extent, amounts:Object.fromEntries(Object.entries(initial).map(([k,n])=>[k,Math.max(0,n+(nu[k]||0)*extent)])), bounds:[lower,upper]});
  return {
    state,
    reset(){ extent=0; time=0; return state(); },
    // rate is signed extent per model time; supply a scientifically appropriate model.
    step(dt,rate){
      if(!Number.isFinite(dt)||dt<0||!Number.isFinite(rate)) throw Error("Invalid step");
      extent=Math.max(lower, Math.min(upper,extent+dt*rate));time+=dt;return state();
    }
  };
}
// Illustration only: target extent must be defined from valid chemistry; tau is normalized.
export function illustrativeRate(state,target,tau=1){
  if(!Number.isFinite(target)||!Number.isFinite(tau)||tau<=0) throw Error("Invalid illustrative rate");
  return (Math.max(state.bounds[0],Math.min(state.bounds[1],target))-state.extent)/tau;
}
export function fixedStepLoop(step,render,{dt=1/60,maxFrame=.25}={}){
  let running=false,last=null,acc=0,handle;
  function frame(ms){
    if(!running)return;
    if(last!==null)acc+=Math.min(maxFrame,(ms-last)/1000);
    last=ms;
    while(acc>=dt){step(dt);acc-=dt;}
    render(); if(running)handle=requestAnimationFrame(frame);
  }
  return {
    play(){if(!running){running=true;last=null;handle=requestAnimationFrame(frame);}},
    pause(){running=false;cancelAnimationFrame(handle);last=null;},
    resetClock(){last=null;acc=0;},
    get running(){return running;}
  };
}
