const CONFIG = {
ownerEmail: 'ufih.bg@gmail.com',
supabaseUrl: 'https://fpauxupyuoqexmneermg.supabase.co',
supabaseKey: 'sb_publishable_Vd1yGuHcbdWXSQ7JgGohQg_DDD2VOA-'
};
let demoExtra=()=>'';let demoWire=()=>{};let demoBanner=()=>{};
const LOGO='data:image/webp;base64,UklGRtIXAABXRUJQVlA4IMYXAACQUwCdASqgAKAAPnkwlEYkoyIhMVccKJAPCWwAzb4m3R5Ifqf636L1ffvP4n/K75HdiUcLsZ/bfcH80P8x6q/MF/XXztfVL5gP2H/cD3dP+j+2Pu0/tv44f475AP6j/gP/r63vsWf3L/oewL/MP7f///XU/dH4SP7T/wv239qv//9YBwvvm38IvwviP5UvWvuH64mVvsM1LPlH3v/Qf3n0F/23gn8W/8z1BfyL+j/7TegbXegR7qfYv9p4aH+p6HfXD/if2X4Av1S/4/li+Ez+C/4PsAfzX+0f9X8qv9V8nP/n/pPQB9Q/+z/O/Aj/Of7l/1Oxd6Pf7jqyTD+914vVzYYMuIebiBEXn52amY2vvL0ORYRQGjb7wS21lzvx6rpNV9XZhZ5iOk7PTh7hkr1Kp76+sUryEDpFWb9PxrS2PTudAszk0zbVpdJqnGBE0LVZCqa7saKzvL6wh+BBEsAUb/YcGXmb/Qlu18mU0pDWWqt+A7M4fY5AQQZQ91xhOtevHeZrcZb/mBFvSC8XfmGQMY4RyWXerlb2UoSnmm5NY83qbcLiOrHU+UkksrHU+o6++Ze6j62Rdg2Spam/+9vKrTXig/yKsljVYfy3QHGQEQisTas9dcmWKTnUEYjRQNPpb/VfaqJnsxCnrC0aRyoT1lOVr6VNREp6waiMDbR1Bj2K5QqMrW6fr5V6eCF//1um/mMzD28eal7NsentUoaBNQYow4pL2v2fTXtWDPsWpUNoU9dkO445IPZvIUaLKvBhZxycCE2hr+Je8RdE/+Qumc+l6INFN74dZjlTEZ1ngYixksg4PhjihpDXucY63rdTHSWO2rXZMEymiN7LqOMlbZ1ksZwhQO1JRYZreVuaqQl4HddiBncBMHSN0B1Hy9k6XWFwAAD+/Mvku74XU7aERsBG/31d9QYbtpaIHhcRYqH/+SMPbZ8EwtaknAzqh8BjH3f5VhSVeOIQYRHymtEjck/TfEKkD9wwMGeWsr227zf0Ev7sTvtwapqhZMpTn6Gygwp6Y9nKh0kvXu0eRgSbfdXxhw1Z/LMTW7QZTqXMdRshsJu4BZdabE8QT4AxQGCWqOP2GbGMoB9ymHMO+tS0WC3J/PdKMTYVyJ1YboLyUoyxRN5jqPGlKzoTCVkSXqDmi/nDhW73FxzMFm62JXl+XPgpi8P2l2Dd95+hsHBrB42kgdRAAAtr2EffnjGu2kjbR7PT11aBwyfaSdpWyKtV71EK08AIemkm9XBPu/s4DQNVkD3aoEXxPJGde+an/KDPF6mzjaJNgyuNvlfSKFLpBLESYmtzUYp2AkxCfHnFW6tgVw6BPiM6axzHiSiswm3moMYJsWvSlC5McoyZ7LI5tuxN49PFNChZ2H+93nLbCWeqNC0iKUejhbAuEWJf4uTMsqqr2cBJ5UjEy/9zYSMbLxHo7DOmEyywrIxLqMxIECaXpEVPyOqA5/oZbeY3/lgQkEbm+6Dr7cdf73To3vX4IfuPwW16zoTUgBWu82jkKHu9S23B7ixffffQye6UbpZMK2lc9hmUbRfNX04RO9IK0SOrIYyQf4ZzATL62pzqTM5MfMXzonpKkfo4r6ppLNZ4ObPLmBSir2kZFvUpRjMIo6pUrWdfrN6hEre8bZkh9t2/ldkmgNn91WMQcRCZH8TMpScDWo6+Lupb5AxuDGZYh/wb1YAcET5LITlUhNhj3Ah1adqZjOWTlr48h5qOMHOBPXNTf/cZTYuiZyf8l7ODHW0z/byIoezEjqOiGHjZGiwuCs1dNk0PJPuWX9IkQZImQuiK8w3Z/N9432CDoGUPd06CX5yqOQbwgYBFNVOHX9XgZDAO9VBNPAyQoCGweiooe0KS08pqVIbnywtZfjYcHlEZuDFX8eWMyXK9zS8zVrRrbpVRH+Q02OvAvB0YssRm6pNfEiXeX1+NlRT+LU4zLXJxFd5AfZWAFDasMXdIt+A2Kuc9P5u4nwogC4XbpRrPAktGYNUN1AEdgFUGemr5lb+kxZdotcuaTk3sXtDKdZ9/yzjdpkzTNn94iWGxqWAuAF+2mNLEMPKvHSxLcwcjabCCo+z2pHQCRINrOxBoYUu1LNftP99zaRGXbpIKtZ8b8YBg4BwOQCx/6ULcD8Q2LXakqSihyI0FZNXwG10H/QMiHV9CMlVJnfArwAdNPH0g+FowknCLrKCA2t0HE47lYj0mLgInLC0ZN8SXW5VAK+i6uGzFbBL2Sapp9YuH/CNmyx3fldVMzP1lKAYn/q7QTUwsnwh7/xz+NUZO0p6A8dO5snsR+Az6jpOUNhN0cxTbL0gjBsU5AC6nSisdER8cI8OA7hrGVEtCEmlMVlL897+WEtnlHFCNJqajVhPvrbYIyeGuAIiLJkjfEpadfd22JH0pC9qEoaK+Y2GAtt6uzd89NwasELlR97qo/u8ZFtcV0Xgup30HyCcQ76X//SeerSXyteI+vzV4mU1jMmXkKP0ByrYSKZF6vhpmjU6iRWx8i8lgiHpCQWpyIMZWrCJ7ep/mLI7qg0OXudDhxS8vYQpuvwGw/KvPhIrXylYgvzS7wV4WvQIS09plMGoWYoUVrnrd1/Ml6fBhxuFmSb0u+EAIFjXLDQbsCo4PcJQNbWSyTPGuxPNcnon1ezeF1YFYtzYB1isBXfAci3qT4Q145aTDJZLhGAvXJ168SNXOmYg2weM7DGxmEZk5D34XEfmKz5QGDxJINoYn2k8mQyliVudeB5hAqAjG7Xj4uLJDV9+5nkgrg2pXHK4ounJh/dkeHsT9MIm6Z141SFAdeGK/m4DaxMxTe2OYsYQW7HQHMniyn8KjjK07Q9nlONLrW4minWUOda3CrBzj0PUfNijea3fZjFeJ4zG+Wc0f3Lw/n8EHpS/faDi5G9xa+G9t8WO98JXxpIM3qQ8NaDrklPvNYTcaQIjgSwW6YSQAkxBwj2xK8I4k816I6Ldr6CEtL3w/+6qpRYpR6vGTKKqEj0ZW/sZ66nv9KdoUOLlSH4qVD5W4cc30GknsaeQcZJytOzW7W1RzCRTif0z4S+CCuK904RkKL4aICwItJuIqiYqxp8gtny9j5m2rE/o2UiTfybNvmQOgUL3usGG0BKr8pHXz/KxBawxnynimuKA7FzB0WCbJYi59mTmrFDu5qQntTkF34RNCfOvd2eNsFQzu2RqmbC/DayTiwrEcnLavQ9Lm81uGRsqw/3+Rsj/rHSGRRVcmheflgh9gbFXQPby6MO7yCecvuK/19JyJRTFhPlP3NqCj9LMY2gGDh/VZjdxkexogO7K0IaYz6WXT7ZGmZXvMRkOZLb5SDWO9ZHH0QWw2I2e2YR0qvViKt+rHDGfOM7vug1nhKchWntHA08qLK42cVH0/tkr5/vFE920gUGvrTXcPdErQ0dMZInt49Z8GFYA9Kf8Jj52rYTP2jsE+LZBewiy/maeixvIskIbVgAEDr1ZYxo2YM2irdjJ2sBFbGAJRqO68jnLKkRn7eGt7Arq3NStqDjGgzAafk4k8hdBDLUJxhAffUpvLX7ZTaGBcY/g098+7cNd7Phmq6t9PcaHv4siXCYc1onBQyxNAtP0rV5VY9dc/qqFQP65m2cdUqe/kynd24qTCx78ruPHPgSiK4O2cOhAYJfdPeeMLYueclE5248f2Cr3xW0jSPa+WbdAhr45qQlE/4mk8t9ZBAsgJKm7WwDm18iJVjF3k8AsXG26BkyOsHuYXT29VcsV2p16YDKwOnpNojMV5GxjO/eljm2G5V8lDUMZN8rSN33PXHHn9Nqns68ktpiYs6EPCN2TVzMF5QCPYw2Ywes7EFn6GErzPVmEcQ4j9uvioDiPkpA6K3g5aSz/M0V/39tC71iMPxa0PIflnUQ3zWoiDf+odnERQiYtbHTAPDUKQcUPpyTo9SR0r8k8eXWYD9jjPfNE+j7y5YG4PJry3iCMdkROCkP+iJPJNfs8kZzQeTFoUJT/ztiS2aS3gZpKrJh6lh+QTuCYbsV+8e/E4/Kx5aK+wOPfNPfOF/GQ+C1JWbi64jEvcfnf6aJYzEOKaoP1nxW+paDoOExVw/OtCeGZ+0TPPdTGvrn2z9munjlJW2Nn0uu90MgazhV5kBMz9vq7yCSjFpqXTV6Zj9NilHbj8ynkZaeG+P+B2u9VDHhXQs0yTFXBoGWrcx6/wV83mF90ML/6TN1a1Ozkp6PeNJ+593lvk8VxFySe1mCmi16Gt6Fn8714LXaDnD8M3oCSYKeMayA6QwtURWQYiyAJQNUwd+3oZofoXgqvH7pTvc377BEnmXIlG1J948lBLfCgXnpDZ0vo3tffhTgxmNsqsBBQXY6T/jDv+riPWKsdNoBJjDsOiU8j47NCWEy8SnYl5yNeEDTdjPn4/LJ2QoAcl/bjK4CTnFJKUpo/4ZsrGV6/DRZGXigvBJ2PNpyn6r8PHqqG3BJIQCQTP8Oq0F72YERkPKDI1k1n0UOl24pfwBG2atFyjDbXBOPhbMp3XpELO0ZPqsJhqZWCE0rCPq0Lr2doa/jUzqI0xtEvcV30hMvBNs9p3Fhq9pgRtulGkXgUM01EpZFZdWTJFDe0B7yBJfyoSg70ljkP12MxQbi/KlS7GeUDv3fofgSu+b5bVVDz+H6sqJAGn6ff1jnytYUX/ZwxpvBb4KKAih5w8QrErpCvQB7HdybFzfnOtX+WdgE1+zQBWyinZjZR/QTTJb8rCKhGEvcdn0EzTSccgc6WTe9Mk8k8MqrEOFxat4zyquslMLrHfioEJNXaWiN5rmrJNB++OwwXha+cTveaSOzcKX23VW3+WeBiwUtICT6PPpy28PLEz+nVR8nMHu34M5VIcbrkMf1UwX0E8F1fDExuF9/Lt+va2sMe5bwOOIWKcZMRBfxuoH2K85f6ZR2GyLGNORf3/Z3w5JydgSf0xQDVGBJkkp3W6/RVPCLBazwMr6it7cKGQzdYkfeqlIf0pWV5wMPaUIH9kvWDfzUYJlIjQiCI2MvQa+93gO8IDdPTVWfxuB+m1MFDOp0+3LkKwQkTI3PjWVa++h5pGksQ5Q/kMG+1EME6phF/0WRN+9ToSiOgzht7w8ofz20hK2xqMuWIPLkI712sQI15CzZ4y/fKGJZlaO5gKiIRnFstDT6kN8jpFiVf/4Y088b2nB0R62Ci6gkpAgGHQwL8kj5tWnLGd7Cpr+V8UWjHBiiDXmNheykYQn8x1gXZoqxerThXho7QzznCyCqzTT6iI7Gb4whh1veDsr1HDSVYUukJqUQRMBVkiqnHCN4y5dzItDXyMO1CiVOvjm+Elc6qXvqD3cYDAONg+Nvewoc2AhFBoxHYn+VKTNpk+GgOTRrleFQkIFci9B0i3AO1kyIIKbhaYWHn/C6XHnjNHBN4PL/6k8QMO1W8yvYx7X6Gt/E82CwBmljnjkMwAWb64ArZvvq7kMboobeyiVPbfL/jkX3yed6JNpOSfU+LEt3bQfMI23NTkajBpJVPtDPK37cmelP1e81JWVGM3SFNcekWuukzwBkjJ2RDO/8i84nbj8/Vi/r458GrM4tPkR/gxmoHPe0R2BSiNZNaAYygEH2pdHjG961pp9GKMkm3yVt9xCZP9ZDFwAaRqb1x712dfinscvzlS2VbyT4sj5otUFVE0/OEBdtYaxfhOVMrUr9yllnd1b2VObzYw1sMzj/Z9MXJphwXqPauNm+0bWIYQX5DfSxacnYDfWKNlx+YgaluJE4Sq7P8lF6sN/TmwR8MNg2Om6gU9x9WW5MsqP8Zxo+Se9jo24EHps4dWM91abMrvpUODea1L5JW/9EoYa9H75CPfke8tLRMtYLcPqFdvJatDxXtv3ZNnxP8JyQrfQCnhZ/Px65W/Jn8F8Vzy8/qA9HfOnVr+z0LZBBdpZWEFU4wcE3FF88iRjGd/otE1MfY+DD2WHH8f7pYkMP2FugtSXE1YP2ypjd7Nahx5W8HLfgsWI0SaPBrgHBzFXnOEoZUUqYQn+Rt+canTjy+bEtE5fCRloJ0qsveGnXV0EAdr0MDy4uXiojfJSqNB+xfPEao1SLZXfOBjYNU2MiW0Q79Hf5o1zyDQPPqQgHwN4r4SULisFiAmnGycBie80TbEA/jhNMZYRyMatWfcH1ZnQFXNkoVENO/t6kDjdddgPIQ6o8CDFGKdOq7NQbWyko3++3ZRx0MhiGxQFdQVc8IT/bSYdIkCHtgmHNRmh4T+rxZs4nifOIc65/AsuNNd/sHKAwIOXgxrproVqmIMeIBduCNSW28wGFg1Y+pB6obZSQ1rO2tlfFwQXueaDoKbq6iAnqQ5SK0ekW3pr63aZ/qegVJQs/tHnuFSEhdS8mToqLsNhbwF7W3nF7a0l23moLwpeTlDrbmhs6WCTDV7JvjPITK+HOSQb2NLvNgx4XmjF2xay64F2rby7eOanx51ka12IFTAaeqbRsfeQ0QW/VlQbOqi3QEbmw/V82ssrl/8K7RVRvrWSNpoq9SQV/WWpWYeAbiq2VPGI9ECH/Ro38zLajUETSQ2K9bgNq5eoXrIjhDrwybM8u6RT+WMUDtPheK15/gDtGZCcPXhmm2eLNGpbXmGdsmVN8azfx1IRN8U8dHj/8TGdNnYz5OpPbl5fqoher7gP9UHOyOKMnDpxWSp3DB+YZKvCHP79L4rHxhGCcFjgd4kOAbLk7yyvhiF4xVozW8mllm+x8RVZuFtEWIL0WBYJPT1vPmLsQw1ggG1pGM7y2gxrb3Be7l1p45TiQeq1i2RvFOP/N/LQs0OsdsY64POADTCZRJXguc/ka286ONUBem/qrTOJAPJfS63G+TgqP+N92g5Hnp/b7OgnSZ8zwip1s89K3IaV1F29s1ppeq5wMEQNKBCkUzcBdfwnn2XPRZJ2dz6mgx8NHGc7BYMC0Xje5ShdU7m4j8nsL+3H8AUhuerIBqrRwliEQMGFIf7EHjOz1Rcx0MPiVnlgYTeUd0DnWnAlkPs6pmPuC9WlIouxW6uIJVoltY9aZoGocmomoaET8bMro4x0B7uBTfMSvayVHV4jPo6z4ymbuaHOAOokFndp8E1S9MskFySS7q43qxoJ7Mx7X6gx0JXbm83lfue+kS1SRVKTnVHvajPQIPgf/b9cNaD8kqEW+9LhNGbfvwvUD6I6dwB0jSqrpG+GTItVIgTGid5IYDzhMqMsxwoNeLaPo0YGfqfbXcNWm023xCZqRM1jZyHpdMBzTxMc8GNYTJRfVHRGgqkrSYRSXZ9l1lcrm+Qyeh1stIcy3iMiUP9uy8zH7u5MEv8hAtGDOS2/1Y+sLUsAqEW8qGpEsNZG2juzlVKw7x1Yu7NElXdaWU2zSy1jqReDJkCuYGbv1j9nayPflnMbMZ6WWx6in1mJ1r2I/A3AOBJgegiV9mbaOWB9PXGFVVMnH0Qrm0Wmzv83sJDaSgcUKCN5b7RZ8kJA9//IebxXhOlLrQv4eNZOMCn8XBzyAnBZ05X0Nn4y7C471GPULCmI2obmVSL6Aba7vYRqgN4cSvQuDKvMhEJbaBgdyICNqUNzMFGZY/p+WzE0AloMplTrDiD7V6dGCEQgTDIisJzQ0wjBO4EWTIpeSMhfrsB22TXwf97loBJo6EORGgDt6Aw9uPRp901izfo61Q0SHsU4SOOtNm8iboL3hlpcqREf6t2qBKZiRBJNO0Lf0udOFD7xRbXpIOsW7LvrkeWrJzT+I+UTwmQf9MEPPf1n2OlRffeiYJ1eBQfVI+EqB6StS0nekDbmKCFU9gxjZ5qzkDu78SBpAiSHvozSOmXP7AGGqbp/swH5mLbXfP2pHqi70qpxCiYPZxAWdUeBEJmNg04BAR7lSnCzprC0UjkJHHIaSWszvDeqxhYDS3WzYBqsyq/PfsseHYAqdJ/sy4Pcw4XMuEw4KqteudPCxzhgz0GLGXl3rd9wnrrZ0W527JCJokRSjqU2iOGrNCR5lDNAH5tVr9tdzKFs9S8DNdTyj2Djcf+kgBgJgUD+B1fq5pfhNzQOOPqkgZBjAbln7nJ4dPfwhb4Xc1B6YFuGHnOCGS1dkFSioKn+2JqvGzqpNgU/nhB3jiuZXxqksofucVZhUkAwNRFgy3a5jQfC14GNv8AuTLZd8Gpr/MZBO36xgAgQ+AAAA==';
const $=(s,el)=>(el||document).querySelector(s);
const $$=(s,el)=>Array.prototype.slice.call((el||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=o=>JSON.parse(JSON.stringify(o));
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const AREAS={trampoline:{label:'Trampoline'},softplay:{label:'Soft play'}};
const AREA_KEYS=['trampoline','softplay'];
const DURS=[{min:30,label:'30 min'},{min:60,label:'1 hour'},{min:120,label:'2 hours'}];
const CARDS=['Basic','Premium'];
const SOCKS=['S','M','L','No socks'];
const SOCK_SIZES=['S','M','L'];
const REASONS=['Customer left early','Entered by mistake','Payment issue','Duplicate entry','Other'];
const ADMIN_TABS=['customers','stats','team','settings','report'];
const REC_TABS={completed:'completed',cancelled:'cancelled',history:null};
const TITLES={completed:'Completed customers',cancelled:'Cancelled customers',history:'History: all check-ins'};
const DEFAULTS={name:'Unlimited Fun Is Here',currency:'\u20B9',remindEvery:2,warnMin:5,bizAddress:'Kovvada, Annavaram, Bhimavaram',bizPhone:'',bizGst:'',waText:'Hello {name}, your play time at UFH ends in {mins} minutes. Thank you for visiting Unlimited Fun Is Here!',
sockPrices:{S:30,M:30,L:30},cardPrices:{Basic:200,Premium:500},
play:{trampoline:{same:true,Basic:{30:150,60:250,120:450},Premium:{30:150,60:250,120:450}},
softplay:{same:false,Basic:{30:100,60:180,120:320},Premium:{30:80,60:150,120:280}}}};
let B=null;                       // backend
let me=null;                      // {email,name,role} or null = public viewer
let appReady=false;
let sPub=null,priceRows=[],lastPriceKey='';
let settings=mergeSettings(null);
let sessions=[],billing={},contacts={},contactMeta={},staffList=[],pstat={},wallets={};
let recovering=false;
let loaded=false,tab='dash',entry=null,lastArea='trampoline',bulk=[];
let remindAt={},muted={},lastAlertKey='',lastOverSig='';
let soundOn=true,audio=null,entryClock=null,bulkClock=null,bulkStartTouched=false;
let unsubs=[],unsubG=null,unsubB=null,unsubC=null,unsubP=null,unsubK=null;
let bookings=[],webBk=[],unsubW=null,outSel=new Set();
let loadDays=30;
const banners={};
const freshF=()=>({q:'',range:'today',from:'',to:'',area:'all',ctype:'all',card:'all',socks:'all',bday:'all',pay:'all',pstat:'all',status:'all'});
const FS={dash:freshF(),completed:freshF(),cancelled:freshF(),history:freshF(),stats:freshF()};
const isAdmin=()=>!!me&&me.role==='admin';
const isStaffUp=()=>!!me;
function mergeSettings(d){
const s=JSON.parse(JSON.stringify(DEFAULTS));if(!d)return s;
['name','currency','bizAddress','waText'].forEach(k=>{if(typeof d[k]==='string'&&d[k])s[k]=d[k]});
['bizPhone','bizGst'].forEach(k=>{if(typeof d[k]==='string')s[k]=d[k]});
['remindEvery','warnMin'].forEach(k=>{if(typeof d[k]==='number')s[k]=d[k]});
SOCK_SIZES.forEach(k=>{if(d.sockPrices&&typeof d.sockPrices[k]==='number')s.sockPrices[k]=d.sockPrices[k]});
CARDS.forEach(k=>{if(d.cardPrices&&typeof d.cardPrices[k]==='number')s.cardPrices[k]=d.cardPrices[k]});
AREA_KEYS.forEach(a=>{
const src=d.play&&d.play[a];if(!src)return;
if(typeof src.same==='boolean')s.play[a].same=src.same;
CARDS.forEach(c=>DURS.forEach(du=>{const v=src[c]&&src[c][du.min];if(typeof v==='number')s.play[a][c][du.min]=v}));
});
return s;
}
function norm(s){
s.players=s.players||1;s.socks=s.socks||'No socks';s.card=s.card||'Basic';s.ctype=s.ctype||'existing';
s.bday=!!s.bday;s.extensions=s.extensions||[];s.pausedMs=s.pausedMs||0;s.pausedAt=s.pausedAt||null;
s.area=AREAS[s.area]?s.area:'trampoline';s.name=s.name||'Guest';return s;
}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const endOf=s=>s.startAt+s.durationMin*60000+(s.pausedMs||0)+(s.pausedAt?Math.max(0,Date.now()-s.pausedAt):0);
const money=n=>settings.currency+Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const clockStr=ms=>new Date(ms).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const dateStr=ms=>new Date(ms).toLocaleDateString([], {day:'numeric',month:'short'});
const startOfDay=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime()};
const ticketStr=n=>'#'+String(n||0).padStart(3,'0');
const getS=id=>sessions.find(x=>x.id===id);
const sum=(a,f)=>a.reduce((n,s)=>n+f(s),0);
const num=v=>Math.max(0,Number(v)||0);
const r2=v=>Math.round(v*100)/100;
function fmtHMS(sec){sec=Math.abs(sec);const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;const mm=String(m).padStart(2,'0'),ss=String(s).padStart(2,'0');return h?h+':'+mm+':'+ss:mm+':'+ss}
function fmtMin(min){min=Math.round(min);if(min<60)return min+' min';const h=Math.floor(min/60),m=min%60;return m?h+'h '+m+'m':h+(h===1?' hour':' hours')}
function toast(msg,bad){const t=document.createElement('div');t.className='toast'+(bad?' bad':'');t.textContent=msg;$('#toasts').appendChild(t);setTimeout(()=>t.remove(),bad?6000:3200)}
const isOver=(s,now)=>s.status==='active'&&endOf(s)<=(now||Date.now());
const bl=s=>billing[s.id]||{};
const dueOf=s=>{const b=bl(s);return (b.total||0)+(b.extTotal||0)+(b.adjust||0)};
const paidOf=s=>Math.min(dueOf(s),bl(s).paidAmount||0);          // amount received so far
const owedOf=s=>Math.max(0,dueOf(s)-paidOf(s));
const cashOf=s=>bl(s).cash||0, upiOf=s=>bl(s).upi||0, cardOf=s=>bl(s).cardAmt||0;
const methodOf=s=>{const p=[];if(cashOf(s)>0)p.push('Cash');if(upiOf(s)>0)p.push('UPI');if(cardOf(s)>0)p.push('Card');if((bl(s).wallet||0)>0)p.push('Prepaid card');if(!p.length&&paidOf(s)>0)p.push('Not recorded');return p.join(' + ')};
const PAYCHIP={pending:'Pending',cash:'Paid by Cash',upi:'Paid by UPI',part:'Part payment',wallet:'From prepaid card'};                  // amount still due
const discOf=s=>bl(s).discount||0;
const statusOf=(bill,rec)=>bill<=0?'paid':rec>=bill?'paid':rec<=0?'pending':'partial';
const STATUS_LABEL={pending:'Pending',partial:'Pending',paid:'Paid'};
function payInfo(s){
if(isAdmin()){if(!billing[s.id])return null;const bill=dueOf(s),rec=paidOf(s);return {bill,rec,due:Math.max(0,bill-rec),status:statusOf(bill,rec)}}
if(me){const p=pstat[s.id];return p?{bill:p.due,rec:null,due:Math.max(0,p.balance),status:p.status}:null}
return null;
}
const phoneOf=s=>contacts[s.id]||'';
const sinceMs=()=>loadDays>0?startOfDay(Date.now())-(loadDays-1)*86400000:0;
function toLocalInput(ms){const d=new Date(ms),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())}
function setBanner(k,msg){banners[k]=msg||'';const m=Object.keys(banners).map(x=>banners[x]).filter(Boolean)[0];const b=$('#banner');b.textContent=m||'';b.hidden=!m}
function writeErr(e){
const c=e&&e.code||'';
toast(c==='permission-denied'?'You do not have permission to do that.':'Could not save'+(c?' ('+c+')':'')+'. Check the connection.',true);
}
const isOwnerEmail=e=>e===String(CONFIG.ownerEmail||'').toLowerCase()||(typeof demoOwner==='string'&&e===demoOwner);
const DAYN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const getOffers=()=>{const r=priceRows.find(x=>x.id==='offers');return r&&r.data&&Array.isArray(r.data.offers)?r.data.offers:[]};
const activeOffers=()=>getOffers().filter(o=>o&&o.active!==false);
const getDrafts=()=>{const r=priceRows.find(x=>x.id==='drafts');return r&&r.data&&Array.isArray(r.data.drafts)?r.data.drafts:[]};
const t12=hm=>{const a=String(hm||'0:0').split(':').map(Number),h=a[0]||0,m=a[1]||0;return ((h%12)||12)+(m?':'+String(m).padStart(2,'0'):'')+' '+(h>=12?'PM':'AM')};
function offerText(o){
const d=(o.days||[]).slice().sort((a,b)=>a-b);
let days='every day';
if(d.length&&d.length<7)days=d.join()==='1,2,3,4,5'?'Mon\u2013Fri':d.map(x=>DAYN[x]).join(', ');
const durs=(o.durations||[]).length?o.durations.map(fmtMin).join(' and '):'any time length';
const ar=(o.areas||[]).length&&o.areas.length<AREA_KEYS.length?o.areas.map(a=>AREAS[a].label).join(' and '):'both play areas';
return days+', '+t12(o.from)+' to '+t12(o.to)+', '+durs+', '+ar;
}
function offerOk(o,ts,area,min){
if(!o||o.active===false)return {ok:false,why:'this offer is switched off.'};
const dt=new Date(ts),hm=dt.getHours()*60+dt.getMinutes();
const f=String(o.from||'00:00').split(':').map(Number),t=String(o.to||'23:59').split(':').map(Number);
const okDay=!(o.days||[]).length||o.days.includes(dt.getDay());
const okTime=hm>=f[0]*60+(f[1]||0)&&hm<t[0]*60+(t[1]||0);
const okDur=!(o.durations||[]).length||o.durations.includes(min);
const okArea=!(o.areas||[]).length||o.areas.includes(area);
if(okDay&&okTime&&okDur&&okArea)return {ok:true,why:''};
return {ok:false,why:'it applies '+offerText(o)+'.'};
}
const draftLabel=d=>AREAS[d.area].label+' \u00B7 '+fmtMin(d.min)+' \u00B7 '+(d.socks==='No socks'?'No socks':'Socks '+d.socks)+' \u00B7 '+(d.ctype==='new'?'New':'Existing');
function renderQuick(){
const el=$('#quickBar');if(!el)return;
const ds=me?getDrafts().filter(d=>d&&AREAS[d.area]):[];
el.hidden=!ds.length;
el.innerHTML=ds.length?'<span class="qlbl">Quick entry:</span>'+ds.map((d,i)=>`<button type="button" data-q="${i}">${esc(draftLabel(d))}</button>`).join(''):'';
}
let waSig='';
const waDigits=p=>{let d=String(p||'').replace(/\D/g,'');if(d.length===11&&d[0]==='0')d=d.slice(1);if(d.length===10)d='91'+d;return d};
function renderWa(){
const el=$('#waBar');if(!el)return;
const now=Date.now();
const list=me?sessions.filter(s=>s.status==='active'&&!s.pausedAt&&now>=s.startAt&&contactMeta[s.id]&&contactMeta[s.id].wa&&!contactMeta[s.id].sent&&waDigits(contacts[s.id]).length>=11&&(endOf(s)-now)<=settings.warnMin*60000):[];
const sig=list.map(s=>s.id+':'+Math.max(0,Math.ceil((endOf(s)-now)/60000))).join('|');
if(sig===waSig)return;
waSig=sig;el.hidden=!list.length;
el.innerHTML=list.map(s=>{const m=Math.ceil((endOf(s)-now)/60000);return `<div class="wa-item" data-id="${esc(s.id)}"><span>WhatsApp reminder for <b>${esc(s.name)}</b> \u00B7 ${m>0?m+' min left':'time is up'}</span><span class="wa-btns"><button class="btn primary" data-wa="send">Send on WhatsApp</button><button class="btn ghost" data-wa="skip">Skip</button></span></div>`}).join('');
}
function pricingVersions(){
const v=priceRows.filter(r=>/^v_/.test(r.id)&&r.data&&typeof r.data.effectiveFrom==='number').map(r=>Object.assign({_id:r.id},r.data)).sort((a,b)=>a.effectiveFrom-b.effectiveFrom);
if(v.length)return v;
const m=priceRows.find(r=>r.id==='main');
return m&&m.data?[Object.assign({_id:'main',effectiveFrom:0},m.data)]:[];
}
function pricingRawAt(ts){const vs=pricingVersions();let pick=vs[0]||null;vs.forEach(x=>{if(x.effectiveFrom<=ts)pick=x});return pick}
const pricesAt=ts=>mergeSettings(pricingRawAt(ts));
const currentPriceKey=()=>{const x=pricingRawAt(Date.now());return x?x._id+':'+x.effectiveFrom:''};
function playFee(area,card,min,P){
const p=(P||settings).play[area],t=(p.same||card==='Basic')?p.Basic:p.Premium;
if(t[min]!=null)return t[min];
return Math.round((t[60]||0)/60*min/5)*5;
}
function calcBill(e,min,dc,P){
P=P||settings;
const n=e.players,fee=playFee(e.area,e.card,min,P);
const freeN=(e.card==='Premium'&&e.bday)?1:0;
const play=fee*Math.max(0,n-freeN);
const sockUnit=e.socks!=='No socks'?(P.sockPrices[e.socks]||0):0,sock=sockUnit*n;
const cardFee=e.ctype==='new'?(P.cardPrices[e.card]||0):0;
let disc=0;   // discounts apply to play time only (never to socks or the card price)
if(dc.t==='pct')disc=Math.round(play*Math.min(100,Math.max(0,dc.v))/100);
else if(dc.t==='amt')disc=Math.min(play,Math.max(0,Math.round(dc.v)));
return {n,fee,freeN,play,sockUnit,sock,card:cardFee,discount:disc,total:play-disc+sock+cardFee};
}
const extPrice=(s,min)=>Math.round((playFee(s.area,s.card,60,pricesAt(s.startAt))||0)/60*min/5)*5*(s.players||1);
async function makeSupabaseBackend(cfg,hooks,modOverride){
const mod=modOverride||await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
const client=mod.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const ok=async p=>{
const r=await p;
if(r.error){const e=new Error(r.error.message);const c=String(r.error.code||'');
e.code=(c==='42501'||/permission denied|row-level security/i.test(r.error.message))?'permission-denied':(c||r.error.message);throw e}
return r.data;
};
const PAGE=1000;
async function fetchAll(make){
let all=[],from=0;
for(;;){const rows=await ok(make().range(from,from+PAGE-1));all=all.concat(rows||[]);if(!rows||rows.length<PAGE)break;from+=PAGE}
return all;
}
const GMAP={baseMin:'base_min',durationMin:'duration_min',startAt:'start_at',endedAt:'ended_at',cancelledAt:'cancelled_at',cancelReason:'cancel_reason',by:'by_name',outBy:'out_by',editedBy:'edited_by',editedAt:'edited_at',pausedAt:'paused_at',pausedMs:'paused_ms'};
const GREV={};Object.keys(GMAP).forEach(k=>{GREV[GMAP[k]]=k});
const toRowG=o=>{const r={};Object.keys(o).forEach(k=>{if(o[k]!==undefined)r[GMAP[k]||k]=o[k]});return r};
const fromRowG=r=>{
const o={};Object.keys(r).forEach(k=>{o[GREV[k]||k]=r[k]});
['ticket','players','baseMin','durationMin','startAt','endedAt','cancelledAt','editedAt','pausedAt','pausedMs'].forEach(k=>{if(o[k]!=null)o[k]=Number(o[k])});
return o;
};
const BMAP={startAt:'start_at',discType:'disc_type',discVal:'disc_val',paidAmount:'paid_amount',cardAmt:'card_amt',paidAt:'paid_at',paidBy:'paid_by',extTotal:'ext_total',extList:'ext_list'};
const toBill=o=>{const r={};Object.keys(o).forEach(k=>{if(o[k]!==undefined)r[BMAP[k]||k]=o[k]});return r};
const fromBill=r=>({offer:r.offer||null,wallet:Number(r.wallet||0),startAt:Number(r.start_at),play:Number(r.play),socks:Number(r.socks),card:Number(r.card),discount:Number(r.discount),discType:r.disc_type,discVal:Number(r.disc_val),
total:Number(r.total),extTotal:Number(r.ext_total),adjust:Number(r.adjust),paidAmount:Number(r.paid_amount),cash:Number(r.cash),upi:Number(r.upi),cardAmt:Number(r.card_amt),paidAt:r.paid_at,paidBy:r.paid_by,extList:r.ext_list||[]});
const fromStaff=r=>({name:r.name,email:r.email,role:r.role,active:r.active,createdAt:Number(r.created_at)});
function live(table,pk,loadRows,toKV,emit,err){
const store=new Map();let alive=true,pend=null,first=true,hiddenAt=0;
const flush=()=>{pend=null;if(alive)emit(store)};
const sched=()=>{if(!pend)pend=setTimeout(flush,60)};
const reload=async()=>{
try{const rows=await loadRows();if(!alive)return;store.clear();rows.forEach(r=>{const kv=toKV(r);store.set(kv[0],kv[1])});flush()}
catch(e){if(err)err(e)}
};
const ch=client.channel('rt_'+table+'_'+Math.random().toString(36).slice(2))
.on('postgres_changes',{event:'*',schema:'public',table},p=>{
if(p.eventType==='DELETE'){const id=p.old&&p.old[pk];if(id!=null)store.delete(id)}
else if(p.new){const kv=toKV(p.new);store.set(kv[0],kv[1])}
sched();
})
.subscribe(status=>{if(status==='SUBSCRIBED'){if(first)first=false;else reload()}});
reload();
const slow=setInterval(reload,10*60*1000);
const vis=()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>120000){hiddenAt=0;reload()}};
const onl=()=>reload();
document.addEventListener('visibilitychange',vis);window.addEventListener('online',onl);
return()=>{alive=false;clearInterval(slow);clearTimeout(pend);document.removeEventListener('visibilitychange',vis);window.removeEventListener('online',onl);try{client.removeChannel(ch)}catch(e){}};
}
const liveOne=(table,cb,err)=>live(table,'id',async()=>await ok(client.from(table).select('id,data').eq('id','main')),r=>[r.id,r.data],st=>cb(st.get('main')||null),err);
let lastKey='__init__';
const userObj=u=>u&&u.email?{email:u.email.toLowerCase(),uid:u.id}:null;
return {
kind:'supabase',
onAuth(cb){
const fire=u=>{const k=u?u.uid:'';if(k===lastKey)return;lastKey=k;cb(u)};
client.auth.getSession().then(r=>fire(userObj(r.data&&r.data.session&&r.data.session.user)));
const r=client.auth.onAuthStateChange((evt,session)=>{
if(evt==='PASSWORD_RECOVERY'){if(hooks&&hooks.recovery)hooks.recovery();return}
if(evt==='INITIAL_SESSION'||evt==='TOKEN_REFRESHED'||evt==='USER_UPDATED')return;
fire(userObj(session&&session.user));
});
return()=>{try{r.data.subscription.unsubscribe()}catch(e){}};
},
async signIn(email,password){
const r=await client.auth.signInWithPassword({email,password});
if(r.error){const e=new Error(r.error.message);e.code=r.error.code||r.error.message;throw e}
},
async signOut(){await client.auth.signOut()},
async resetPassword(email){
const r=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
if(r.error){const e=new Error(r.error.message);e.code=r.error.code||r.error.message;throw e}
},
async signUpOwner(email,password){
const r=await client.auth.signUp({email,password});
if(r.error){const e=new Error(r.error.message);e.code=r.error.code||r.error.message;throw e}
return {needsConfirm:!(r.data&&r.data.session)};
},
async updatePassword(pw){
const r=await client.auth.updateUser({password:pw});
if(r.error){const e=new Error(r.error.message);e.code=r.error.code||r.error.message;throw e}
},
async getStaffDoc(email){
const r=await ok(client.from('staff').select('*').eq('email',email).maybeSingle());
return r?fromStaff(r):null;
},
async saveStaff(email,obj){
const row={email};
if(obj.name!==undefined)row.name=obj.name;
if(obj.role!==undefined)row.role=obj.role;
if(obj.active!==undefined)row.active=obj.active;
if(obj.createdAt!==undefined)row.created_at=obj.createdAt;
await ok(client.from('staff').upsert(row,{onConflict:'email'}));
},
async createAuthUser(email,password){
const c=mod.createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'ufh-secondary'}});
const r=await c.auth.signUp({email,password});
if(r.error){
const e=new Error(r.error.message);
e.code=(r.error.code==='user_already_exists'||/already registered/i.test(r.error.message))?'auth/email-already-in-use':(r.error.code==='weak_password'?'auth/weak-password':(r.error.code||r.error.message));
throw e;
}
if(r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&r.data.user.identities.length===0){const e=new Error('exists');e.code='auth/email-already-in-use';throw e}
return {needsConfirm:!(r.data&&r.data.session)};
},
subSettings:(cb,err)=>liveOne('app_settings',cb,err),
subPricing:(cb,err)=>live('app_pricing','id',()=>fetchAll(()=>client.from('app_pricing').select('id,data').order('id')),r=>[r.id,r.data],st=>cb(Array.from(st.entries()).map(e=>({id:e[0],data:e[1]}))),err),
subWallets:(cb,err)=>live('wallets','id',()=>fetchAll(()=>client.from('wallets').select('*').order('id')),r=>[r.id,{name:r.name||'',phone:r.phone||'',balance:Number(r.balance)}],st=>cb(Object.fromEntries(st)),err),
walletCreate:async(c,n,p)=>{await ok(client.rpc('wallet_create',{p_card:c,p_name:n,p_phone:p}))},
walletTopup:async(c,a,b,m,by)=>{await ok(client.rpc('wallet_topup',{p_card:c,p_amount:a,p_bonus:b,p_method:m,p_by:by}))},
walletPay:async(g,c,a,by)=>{await ok(client.rpc('wallet_pay',{p_guest:g,p_card:c,p_amount:a,p_by:by}))},
walletAdjust:async(c,d,n,by)=>{await ok(client.rpc('wallet_adjust',{p_card:c,p_delta:d,p_note:n,p_by:by}))},
rows:async(t,q)=>{q=q||{};let r=client.from(t).select('*');(q.eq||[]).forEach(e=>{r=r.eq(e[0],e[1])});(q.gte||[]).forEach(e=>{r=r.gte(e[0],e[1])});(q.order||[]).forEach(o=>{r=r.order(o)});return (await ok(r))||[]},
save:async(t,row,conf)=>{await ok(client.from(t).upsert(row,{onConflict:conf||'id'}))},
del:async(t,m)=>{let r=client.from(t).delete();Object.keys(m).forEach(k=>{r=r.eq(k,m[k])});await ok(r)},
skAdd:async r=>{await ok(client.from('sock_tx').insert(r))},
skCfg:async rows=>{await ok(client.from('sock_cfg').upsert(rows,{onConflict:'size'}))},
rpcRows:async(n,a)=>(await ok(client.rpc(n,a)))||[],
saveOffers:async list=>{await ok(client.from('app_pricing').upsert({id:'offers',data:{offers:list}},{onConflict:'id'}))},
saveDrafts:async list=>{await ok(client.from('app_pricing').upsert({id:'drafts',data:{drafts:list}},{onConflict:'id'}))},
savePricingVersion:async(o,opt)=>{await ok(client.from('app_pricing').upsert((opt&&opt.skipMain)?[{id:'v_'+o.effectiveFrom,data:o}]:[{id:'v_'+o.effectiveFrom,data:o},{id:'main',data:o}],{onConflict:'id'}))},
subStaff:(cb,err)=>live('staff','email',()=>fetchAll(()=>client.from('staff').select('*').order('email')),r=>[r.email,fromStaff(r)],st=>cb(Array.from(st.values())),err),
subGuests:(since,cb,err)=>live('guests','id',()=>fetchAll(()=>client.from('guests').select('*').gte('start_at',since||0).order('start_at',{ascending:false}).order('id')),
r=>[r.id,fromRowG(r)],st=>cb(Array.from(st.values())),err),
subContacts:(since,cb,err)=>live('contacts','id',()=>fetchAll(()=>client.from('contacts').select('id,phone,wa,wa_sent_at').gte('start_at',since||0).order('id')),
r=>[r.id,{phone:r.phone||'',wa:!!r.wa,sent:r.wa_sent_at?Number(r.wa_sent_at):null}],st=>{const a=Array.from(st.entries());cb(Object.fromEntries(a.map(e=>[e[0],e[1].phone])),Object.fromEntries(a.map(e=>[e[0],{wa:e[1].wa,sent:e[1].sent}])))},err),
subBookings:(cb,err)=>live('bookings','id',()=>fetchAll(()=>client.from('bookings').select('*').gte('visit_date',localDate(Date.now()-2*864e5)).order('visit_date').order('id')),r=>[r.id,r],st=>cb(Array.from(st.values())),err),
subWeb:(cb,err)=>live('ufh_bookings','id',()=>fetchAll(()=>client.from('ufh_bookings').select('id,code,date,t,dur,name,phone,type,card,vis,nt,ns,amt,pay,st,coupon,tracker_in').gte('date',localDate(Date.now()-2*864e5)).order('date').order('id')),r=>[r.id,r],st=>cb(Array.from(st.values())),err),
markWeb:async(code,o)=>{const r=await ok(client.from('ufh_bookings').update(o).eq('code',code).is('tracker_in',null).select('code'));if(Array.isArray(r)&&!r.length){const e=new Error('already');e.code='already';throw e}},
patchBooking:async(id,o)=>{await ok(client.from('bookings').update(o).eq('id',id))},
subPayStatus:(since,cb,err)=>live('payment_status','id',()=>fetchAll(()=>client.from('payment_status').select('*').gte('start_at',since||0).order('id')),
r=>[r.id,{due:Number(r.due),balance:Number(r.balance),status:r.status}],st=>cb(Object.fromEntries(st)),err),
addPayment:async(id,o)=>{await ok(client.rpc('billing_add_payment',{p_id:id,p_cash:o.cash||0,p_upi:o.upi||0,p_by:o.by||''}))},
setDiscount:async(id,o)=>{await ok(client.rpc('billing_set_discount',{p_id:id,p_type:o.t,p_val:o.v}))},
setPayMethod:async(id,m)=>{await ok(client.rpc('billing_set_method',{p_id:id,p_method:m}))},
updateItems:async(id,o)=>{await ok(client.rpc('billing_update_items',{p_id:id,p_play:o.play,p_socks:o.socks,p_card:o.card}))},
setPaid:async(id,paid,by,method)=>{await ok(client.rpc('billing_set_paid',{p_id:id,p_paid:!!paid,p_by:by||'',p_method:method||'cash'}))},
subBilling:(since,cb,err)=>live('billing','id',()=>fetchAll(()=>client.from('billing').select('*').gte('start_at',since||0).order('id')),
r=>[r.id,fromBill(r)],st=>cb(Object.fromEntries(st)),err),
createGuest:async s=>{await ok(client.from('guests').insert(toRowG(s)))},
async patchGuest(id,fields,ops){
if(ops&&ops.inc&&ops.inc.durationMin){
const x=(ops.union&&ops.union.extensions)||{};
await ok(client.rpc('guest_add_time',{p_id:id,p_min:ops.inc.durationMin,p_by:x.by||'',p_at:x.at||Date.now()}));
return;
}
const row=toRowG(fields||{});
if(Object.keys(row).length)await ok(client.from('guests').update(row).eq('id',id));
},
deleteGuest:async id=>{await ok(client.from('guests').delete().eq('id',id))},
saveSettings:async o=>{await ok(client.from('app_settings').upsert({id:'main',data:o},{onConflict:'id'}))},
savePricing:async o=>{await ok(client.from('app_pricing').upsert({id:'main',data:o},{onConflict:'id'}))},
async saveContact(id,o){
const row={id};
if(o.phone!==undefined)row.phone=o.phone;
if(o.startAt!==undefined)row.start_at=o.startAt;
if(o.wa!==undefined)row.wa=o.wa;
if(o.waSent!==undefined)row.wa_sent_at=o.waSent;
await ok(client.from('contacts').upsert(row,{onConflict:'id'}));
},
createBilling:async(id,o)=>{
await ok(client.rpc('billing_create',{p:{id,start_at:o.startAt,play:o.play,socks:o.socks,card:o.card,discount:o.discount,disc_type:o.discType,disc_val:o.discVal,total:o.total,paid:!!o.paid,pay_method:o.payMethod||'cash',cash_amt:o.cashAmt,upi_amt:o.upiAmt,offer:o.offer,paid_by:o.paidBy}}));
},
setBilling:async(id,o)=>{await ok(client.from('billing').upsert(Object.assign({id},toBill(o)),{onConflict:'id'}))},
addExtBilling:async(id,price,min)=>{await ok(client.rpc('billing_add_ext',{p_id:id,p_price:price,p_min:min}))},
deleteBilling:async id=>{await ok(client.from('billing').delete().eq('id',id))},
deleteContact:async id=>{await ok(client.from('contacts').delete().eq('id',id))}
};
}
const configured=()=>!!(CONFIG.supabaseUrl&&CONFIG.supabaseKey&&CONFIG.ownerEmail);
function showGate(html){$('#app').hidden=true;$('#gate').hidden=false;$('#gateBody').innerHTML=html}
function hideGate(){$('#gate').hidden=true;$('#app').hidden=false}
function gateSetup(){
showGate(`<p>Setup needed</p><ol><li>Open <code>index.html</code> and fill in the <b>CONFIG</b> block at the top of the script with your Supabase address and public key.</li><li>Upload the file again to GitHub. Vercel updates the site by itself.</li></ol>`);
}
function gateOwner(){
showGate(`<p>Create the owner account for ${esc(CONFIG.ownerEmail)}</p>
<form id="owForm" class="stack"><label class="field"><span>Choose a password (at least 6 characters)</span><input id="owPass" type="password" minlength="6" autocomplete="new-password" required></label>
<p class="gate-err" id="owErr"></p><button class="btn primary big block" id="owGo">Create account</button></form>
<div style="text-align:center;margin-top:8px"><button class="linkbtn" id="owBack">Back to sign in</button></div>`);
$('#owBack').onclick=()=>gateLogin();
$('#owForm').addEventListener('submit',async e=>{
e.preventDefault();$('#owGo').disabled=true;$('#owErr').style.color='var(--over)';
try{
const r=await B.signUpOwner(CONFIG.ownerEmail,$('#owPass').value);
if(r&&r.needsConfirm){$('#owErr').style.color='var(--ok)';$('#owErr').textContent='Almost done. Open the email sent to '+CONFIG.ownerEmail+', click the confirmation link, then come back and sign in. (If you already created this account, just sign in.)'}
}catch(er){$('#owErr').textContent='Could not create the account ('+((er&&er.code)||'error')+').';$('#owGo').disabled=false}
});
}
function gateRecovery(){
showGate(`<p>Choose a new password</p><form id="rcForm" class="stack"><label class="field"><span>New password (at least 6 characters)</span><input id="rcPass" type="password" autocomplete="new-password" minlength="6" required></label><p class="gate-err" id="rcErr"></p><button class="btn primary big block" id="rcGo">Save password</button></form>`);
$('#rcForm').addEventListener('submit',async e=>{
e.preventDefault();$('#rcGo').disabled=true;
try{await B.updatePassword($('#rcPass').value);toast('Password saved. Please sign in.');setTimeout(()=>{history.replaceState(null,'',location.pathname);location.reload()},900)}
catch(er){$('#rcErr').textContent='Could not save the password ('+((er&&er.code)||'error')+'). Try the reset email again.';$('#rcGo').disabled=false}
});
}
function gateLogin(note){
showGate(`<p>${esc(note||'Staff sign in')}</p>
<form id="lgForm" autocomplete="on" class="stack">
<label class="field"><span>Email</span><input id="lgEmail" type="email" autocomplete="username" required></label>
<label class="field"><span>Password</span><input id="lgPass" type="password" autocomplete="current-password" required></label>
<p class="gate-err" id="lgErr"></p>
<button class="btn primary big block" id="lgGo">Sign in</button>
</form>
<div style="text-align:center;margin-top:8px"><button class="linkbtn" id="lgForgot">Forgot password?</button> <button class="linkbtn" id="lgBack">Back to public view</button></div>
<div style="text-align:center"><button class="linkbtn" id="lgOwner" style="font-size:13px;color:var(--muted)">First time? Create the owner account</button></div>
${demoExtra()}`);
const go=async(email,pw)=>{
$('#lgErr').textContent='';$('#lgGo').disabled=true;
try{await B.signIn(email.trim().toLowerCase(),pw)}
catch(e){
const c=e&&e.code||'';
$('#lgErr').textContent=/invalid|wrong-password|user-not-found/.test(c)?'Wrong email or password.':c==='email_not_confirmed'?'This email is not confirmed yet. Check your inbox for the confirmation email.':/too-many|rate_limit/.test(c)?'Too many tries. Wait a few minutes and try again.':/network|fetch/i.test(c+(e&&e.message))?'No internet connection.':'Could not sign in ('+(c||'error')+').';
$('#lgGo').disabled=false;
}
};
$('#lgForm').addEventListener('submit',e=>{e.preventDefault();go($('#lgEmail').value,$('#lgPass').value)});
$('#lgBack').onclick=hideGate;
$('#lgOwner').onclick=gateOwner;
$('#lgForgot').onclick=async()=>{
const em=$('#lgEmail').value.trim().toLowerCase();
if(!em){$('#lgErr').textContent='Type your email above first.';return}
try{await B.resetPassword(em);$('#lgErr').style.color='var(--ok)';$('#lgErr').textContent='If this email is registered, a reset link is on its way.'}
catch(e){$('#lgErr').textContent='Could not send the reset email.'}
};
demoWire(go);
}
function gateBlocked(msg){
showGate(`<p>${esc(msg)}</p><button class="btn ghost block" id="gbOut">Sign out</button>`);
$('#gbOut').onclick=()=>B.signOut();
}
async function onAuthChange(u){
if(recovering)return;
stopSubs();me=null;
if(!u){enterApp();return}
showGate('<p>Checking your access...</p>');
try{
let doc=await B.getStaffDoc(u.email);
if(!doc&&isOwnerEmail(u.email)){
doc={name:'Owner',email:u.email,role:'admin',active:true,createdAt:Date.now()};
await B.saveStaff(u.email,doc);
}
if(!doc){gateBlocked('This account has not been added yet. Ask your admin to add your email under Staff & access.');return}
if(doc.active===false){gateBlocked('This account has been switched off. Please contact your admin.');return}
me={email:u.email,name:doc.name||u.email,role:doc.role==='admin'?'admin':'staff'};
}catch(e){
gateBlocked(e&&e.code==='permission-denied'?'The database refused access. The database setup may not have been applied to this project.':'Could not check your access. Check the internet connection and reload.');
return;
}
enterApp();
}
function enterApp(){
hideGate();appReady=true;
document.body.classList.toggle('admin',isAdmin());
document.body.classList.toggle('public',!me);
$('#userChip').hidden=!me;$('#loginBtn').hidden=!!me;
if(me){$('#userName').textContent=me.name;$('#userRole').textContent=isAdmin()?'ADMIN':'STAFF'}
Object.assign(FS,{dash:freshF(),completed:freshF(),cancelled:freshF(),history:freshF(),stats:freshF()});
loadDays=Number(lsGet(me?'ufh4_win':'ufh4_win_pub')||0)||(me?30:7);
if(B.kind==='demo')demoBanner();
loaded=false;sessions=[];billing={};contacts={};contactMeta={};pstat={};
startSubs();switchTab(ADMIN_TABS.includes(tab)?'dash':tab);
}
$('#signOutBtn').addEventListener('click',()=>B.signOut());
$('#pwBtn').addEventListener('click',()=>{
openDlg(`<h2>Change my password</h2><label class="field"><span>New password (at least 6 characters)</span><input id="npw" type="password" autocomplete="new-password" minlength="6"></label>
<div class="dlg-actions"><button class="btn ghost" id="npNo">Cancel</button><button class="btn primary" id="npOk">Save password</button></div>`);
$('#npNo').onclick=closeDlg;
$('#npOk').onclick=async()=>{
const p=$('#npw').value;if(p.length<6){toast('Use at least 6 characters.',true);return}
try{await B.updatePassword(p);closeDlg();toast('Password changed.')}catch(e){toast('Could not change the password ('+((e&&e.code)||'error')+').',true)}
};
});
$('#loginBtn').addEventListener('click',()=>gateLogin());
function subErr(e){
const c=e&&e.code||'';
if(c==='permission-denied'){setBanner('perm','The database refused a request. Make sure the latest database setup (SQL) has been applied.');return}
toast('Live connection problem'+(c?' ('+c+')':'')+'.',true);
}
function stopSubs(){
unsubs.forEach(f=>{try{f()}catch(e){}});unsubs=[];
[unsubG,unsubB,unsubC,unsubP,unsubK,unsubW].forEach(f=>{if(f){try{f()}catch(e){}}});unsubG=unsubB=unsubC=unsubP=unsubK=unsubW=null;if(!me){bookings=[];webBk=[]}
}
function rebuildSettings(){settings=mergeSettings(Object.assign({},pricingRawAt(Date.now())||{},sPub||{}));lastPriceKey=currentPriceKey();applySettings();if(tab==='settings')renderPriceHistory();else renderAll()}
function startGuestSubs(){
[unsubG,unsubB,unsubC,unsubP,unsubK,unsubW].forEach(f=>{if(f){try{f()}catch(e){}}});unsubG=unsubB=unsubC=unsubP=unsubK=unsubW=null;if(!me){bookings=[];webBk=[]}
unsubG=B.subGuests(sinceMs(),list=>{sessions=list.map(norm);loaded=true;setBanner('perm','');renderAll()},subErr);
if(me)unsubC=B.subContacts(sinceMs(),(m,meta)=>{contacts=m;contactMeta=meta||{};renderAll()},subErr);
if(isAdmin())unsubB=B.subBilling(sinceMs(),b=>{billing=b;renderAll()},subErr);
if(me)unsubK=B.subBookings(l=>{bookings=l;renderAll()},subErr);
if(me)unsubW=B.subWeb(l=>{webBk=l;renderAll()},subErr);
if(me&&!isAdmin())unsubP=B.subPayStatus(sinceMs(),m=>{pstat=m;renderAll()},subErr);
}
function startSubs(){
unsubs.push(B.subSettings(s=>{sPub=s;rebuildSettings()},subErr));
if(me)unsubs.push(B.subPricing(rows=>{priceRows=rows;rebuildSettings()},subErr));
if(me)unsubs.push(B.subWallets(m=>{wallets=m;if(tab==='wallets')renderWallets()},subErr));
if(isAdmin())unsubs.push(B.subStaff(l=>{staffList=l;if(tab==='team')renderTeam()},subErr));
startGuestSubs();
}
function setWindow(days){loadDays=days;lsSet(me?'ufh4_win':'ufh4_win_pub',String(days));loaded=false;sessions=[];billing={};contacts={};contactMeta={};pstat={};startGuestSubs();renderAll()}
window.addEventListener('offline',()=>setBanner('net','You are offline. New entries are kept on this device and will sync when the internet returns.'));
window.addEventListener('online',()=>setBanner('net',''));
document.addEventListener('pointerdown',()=>{
if(!audio){try{audio=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}
if(audio&&audio.state==='suspended')audio.resume();
},{passive:true});
function beep(){
if(!soundOn||!audio||!me)return;
try{[0,0.3,0.6,1.0,1.3,1.6].forEach((d,i)=>{
const o=audio.createOscillator(),g=audio.createGain();o.type='square';o.frequency.value=i%2?660:880;
g.gain.setValueAtTime(0.0001,audio.currentTime+d);
g.gain.exponentialRampToValueAtTime(0.18,audio.currentTime+d+0.02);
g.gain.exponentialRampToValueAtTime(0.0001,audio.currentTime+d+0.22);
o.connect(g);g.connect(audio.destination);o.start(audio.currentTime+d);o.stop(audio.currentTime+d+0.24);
})}catch(e){}
}
function syncSound(){const b=$('#soundBtn');b.setAttribute('aria-pressed',String(soundOn));b.textContent=soundOn?'Sound on':'Sound off'}
$('#soundBtn').addEventListener('click',()=>{soundOn=!soundOn;lsSet('ufh4_sound',soundOn?'1':'0');syncSound();if(soundOn)beep()});
function syncNotifBtn(){$('#notifBtn').hidden=!(window.Notification&&Notification.permission==='default')}
$('#notifBtn').addEventListener('click',()=>{
try{Notification.requestPermission().then(p=>{syncNotifBtn();toast(p==='granted'?'Pop-up alerts enabled.':'Pop-up alerts were not allowed.',p!=='granted')})}catch(e){syncNotifBtn()}
});
function popup(s){
if(!me)return;
try{if(window.Notification&&Notification.permission==='granted')new Notification("Time's up: "+s.name,{body:AREAS[s.area].label+' \u00B7 '+s.players+' player'+(s.players>1?'s':'')+'. Mark out or add time.',tag:s.id})}catch(e){}
try{if(navigator.vibrate)navigator.vibrate([300,120,300,120,300])}catch(e){}
}
const overdueList=now=>sessions.filter(s=>isOver(s,now)).sort((a,b)=>endOf(a)-endOf(b));
function runReminders(now){
const list=overdueList(now);let fire=false,key='';
list.forEach(s=>{
const k=s.id+':'+endOf(s);key+=k+(muted[k]?'m':'')+'|';
if(!muted[k]&&(!remindAt[k]||now-remindAt[k]>=settings.remindEvery*60000)){remindAt[k]=now;fire=true;popup(s)}
});
if(fire)beep();
if(key!==lastAlertKey){lastAlertKey=key;
$('#alerts').innerHTML=list.map(s=>{
const k=s.id+':'+endOf(s);
return `<div class="alert" data-id="${esc(s.id)}"><div class="t"><b>Time\u2019s up: ${esc(s.name)}</b><span>${esc(AREAS[s.area].label)} \u00B7 ${s.players} player${s.players>1?'s':''} \u00B7 <i class="overtxt" data-end="${endOf(s)}"></i></span></div>
<div class="a-actions stf"><button class="btn primary" data-a="out" data-write>Mark out</button><button class="btn ghost" data-a="more" data-write>Add time</button>
<button class="btn ghost" data-a="mute"${muted[k]?' disabled':''}>${muted[k]?'Silenced':'Silence'}</button></div></div>`;
}).join('');
}
$$('#alerts .overtxt').forEach(el=>{const m=Math.floor((now-Number(el.dataset.end))/60000);el.textContent=m<1?'just now':'over by '+fmtMin(m)});
const base=$('#bizName').textContent+' \u00B7 Guest Tracker';
document.title=list.length&&Math.floor(now/1000)%2?'('+list.length+') Time\u2019s up!':base;
}
$('#alerts').addEventListener('click',e=>{
const b=e.target.closest('[data-a]');if(!b||!me)return;
const id=b.closest('.alert').dataset.id,s=getS(id);if(!s)return;
if(b.dataset.a==='out')openOut(id);else if(b.dataset.a==='more')openExtend(id);
else{muted[id+':'+endOf(s)]=1;lastAlertKey='';toast('Reminders silenced for '+s.name+'. They stay listed until marked out.')}
});
const FOPT={
range:['Date',[['today','Today'],['yesterday','Yesterday'],['7','Last 7 days'],['30','Last 30 days'],['month','This month'],['all','All loaded'],['custom','Custom dates']]],
area:['Play area',[['all','Both areas'],['trampoline','Trampoline'],['softplay','Soft play']]],
ctype:['Customer',[['all','New & existing'],['new','New'],['existing','Existing']]],
card:['Card',[['all','Any card'],['Basic','Basic'],['Premium','Premium']]],
socks:['Socks',[['all','Any socks'],['S','S'],['M','M'],['L','L'],['No socks','No socks']]],
bday:['Birthday free play',[['all','Any'],['yes','Yes'],['no','No']]],
pstat:['Payment',[['all','Any'],['pending','Pending'],['paid','Paid']]],
status:['Status',[['all','All'],['active','Playing'],['over','Time up'],['completed','Completed'],['cancelled','Cancelled']]]
};
const baseKeys=()=>['range','area','ctype','card','socks','bday'].concat(me?['pstat']:[]);
const WIN_ALL=[[1,'Today only'],[7,'Last 7 days'],[30,'Last 30 days'],[90,'Last 90 days'],[365,'Last year'],[0,'Everything']];
const winOpts=()=>me?WIN_ALL.filter(x=>x[0]>=7||x[0]===0):WIN_ALL.filter(x=>x[0]===7||x[0]===30);
function bounds(st){
const sod=startOfDay(Date.now()),D=86400000;
switch(st.range){
case 'today':return [sod,sod+D];
case 'yesterday':return [sod-D,sod];
case '7':return [sod-6*D,sod+D];
case '30':return [sod-29*D,sod+D];
case 'month':{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return [d.getTime(),sod+D]}
case 'custom':return [st.from?new Date(st.from+'T00:00:00').getTime():0,st.to?new Date(st.to+'T23:59:59.999').getTime()+1:Infinity];
default:return [0,Infinity];
}
}
function match(s,st,o){
o=o||{};
if(!o.skipDate){const b=bounds(st);if(s.startAt<b[0]||s.startAt>=b[1])return false}
if(st.area!=='all'&&s.area!==st.area)return false;
if(st.ctype!=='all'&&s.ctype!==st.ctype)return false;
if(st.card!=='all'&&s.card!==st.card)return false;
if(st.socks!=='all'&&s.socks!==st.socks)return false;
if(st.bday==='yes'&&!s.bday)return false;
if(st.bday==='no'&&s.bday)return false;
if(st.pstat!=='all'&&me){const pi=payInfo(s);if(!pi)return false;if((pi.status==='paid'?'paid':'pending')!==st.pstat)return false}
if(!o.skipStatus&&st.status!=='all'){
if(st.status==='over'){if(!isOver(s))return false}
else if(st.status==='active'){if(s.status!=='active'||isOver(s))return false}
else if(s.status!==st.status)return false;
}
const q=st.q.trim().toLowerCase();
if(q&&[s.name,phoneOf(s),s.remark,ticketStr(s.ticket),String(s.ticket)].join(' ').toLowerCase().indexOf(q)<0)return false;
return true;
}
function applyBar(el){Object.assign(el._st,el._draft);el._cb()}
function buildBar(sel,st,keys,cb,withSearch,withWin){
const el=$(sel);el._st=st;el._cb=cb;el._draft=Object.assign({},st);
const d=el._draft;let h='';
if(withSearch)h+=`<label class="f"><span>Search by name</span><input type="search" data-f="q" placeholder="Name${me?', phone':''}, ticket, remark" value="${esc(d.q)}"></label>`;
keys.forEach(k=>{
const o=FOPT[k];
h+=`<label class="f"><span>${o[0]}</span><select data-f="${k}">${o[1].map(x=>`<option value="${esc(x[0])}"${d[k]===x[0]?' selected':''}>${esc(x[1])}</option>`).join('')}</select></label>`;
if(k==='range')h+=`<div class="f cust"${d.range==='custom'?'':' hidden'}><label><span>From</span><input type="date" data-f="from" value="${esc(d.from)}"></label><label><span>To</span><input type="date" data-f="to" value="${esc(d.to)}"></label></div>`;
});
h+='<button class="btn primary" data-apply style="min-height:38px;padding:6px 20px">Search</button><button class="btn ghost" data-reset style="min-height:38px;padding:6px 14px">Reset</button>';
if(withWin)h+=`<label class="f" style="margin-left:auto"><span>Data loaded</span><select data-win>${winOpts().map(x=>`<option value="${x[0]}"${loadDays===x[0]?' selected':''}>${x[1]}</option>`).join('')}</select></label>`;
el.innerHTML='<div class="fbar">'+h+'</div>';
el._keys=keys;el._search=withSearch;el._win=withWin;
if(!el._bound){
el._bound=true;
el.addEventListener('input',e=>{
if(e.target.dataset&&e.target.dataset.win!==undefined){setWindow(Number(e.target.value));return}
const f=e.target.dataset&&e.target.dataset.f;if(!f)return;
el._draft[f]=e.target.value;
if(f==='range'){const c=$('.cust',el);if(c)c.hidden=el._draft.range!=='custom'}
});
el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.f){e.preventDefault();applyBar(el)}});
el.addEventListener('click',e=>{
if(e.target.closest('[data-apply]')){applyBar(el);return}
if(e.target.closest('[data-reset]')){Object.assign(el._st,freshF());buildBar(sel,el._st,el._keys,el._cb,el._search,el._win);el._cb()}
});
}
}
const custKey=s=>String(s.name||'').trim().toLowerCase();
function customers(){
const m={};
sessions.filter(s=>s.status!=='cancelled').sort((a,b)=>a.startAt-b.startAt).forEach(s=>{
const k=custKey(s);if(!k)return;
const c=m[k]||(m[k]={name:s.name,phone:'',card:s.card,visits:0,players:0,bdays:0,first:s.startAt,last:s.startAt,spent:0,socks:s.socks});
c.name=s.name;if(phoneOf(s))c.phone=phoneOf(s);c.card=s.card;c.socks=s.socks;c.visits++;c.players+=s.players;if(s.bday)c.bdays++;c.last=s.startAt;c.spent+=paidOf(s);
});
return m;
}
const findCustomer=name=>{const k=String(name||'').trim().toLowerCase();return k?customers()[k]||null:null};
function cardHTML(s){
const facts=[`<span class="fact">${esc(ticketStr(s.ticket))}</span>`,`<span class="fact">${s.players} player${s.players>1?'s':''}</span>`,
`<span class="fact ${s.ctype==='new'?'nw':''}">${s.ctype==='new'?'New customer':'Existing'}</span>`,`<span class="fact">${esc(s.card)} card</span>`,
`<span class="fact">Socks: ${esc(s.socks)}</span>`];
if(s.bday)facts.push('<span class="fact hl">Birthday free play</span>');
const pi=payInfo(s);
if(pi)facts.push(`<span class="fact pay-${pi.status}">${STATUS_LABEL[pi.status]}${pi.status!=='paid'?' \u00B7 Due '+esc(money(pi.due)):(isAdmin()&&methodOf(s)?' \u00B7 '+esc(methodOf(s)):'')}</span>`);
const ph=phoneOf(s);
return `<article class="guest" data-id="${esc(s.id)}" data-area="${esc(s.area)}" data-start="${s.startAt}" data-end="${endOf(s)}" data-dur="${s.durationMin}" data-frozen="${s.pausedAt?Math.round((s.startAt+s.durationMin*60000+(s.pausedMs||0)-s.pausedAt)/1000):''}" data-state="ok">
<div class="g-top"><div>${me?`<label class="osel"><input type="checkbox" data-osel="${esc(s.id)}"${outSel.has(s.id)?' checked':''}> Select</label>`:''}<span class="areatag">${esc(AREAS[s.area].label)}</span><h3>${esc(s.name)}</h3>
<p class="meta"><span class="stw">${s.startAt>Date.now()?'Starts':'In'}</span> at ${esc(clockStr(s.startAt))} \u00B7 ${esc(fmtMin(s.durationMin))} booked${ph?' \u00B7 '+esc(ph):''}</p></div><span class="badge">Playing</span></div>
<div class="timer">--:--</div><div class="track"><span></span></div>
<div class="facts">${facts.join('')}</div>
${s.remark?`<p class="remark">\u201C${esc(s.remark)}\u201D</p>`:''}
<div class="g-actions">${s.pausedAt?'<button class="btn ghost" data-act="resume" data-write>Resume</button>':(isOver(s)||s.startAt>Date.now()?'':'<button class="btn ghost" data-act="pause" data-write>Pause</button>')}<button class="btn ghost" data-act="extend" data-write>Add time</button><button class="btn ghost" data-act="edit" data-write>Edit</button><button class="btn ghost" data-act="pay" data-write>Payment</button><button class="btn ghost" data-act="slip" data-write>Slip</button><button class="btn ghost" data-act="cancel" data-write>Cancel</button><button class="btn primary" data-act="out" data-write>Mark out</button></div></article>`;
}
const cp=(title,rows)=>`<div class="cp"><h3>${esc(title)}</h3>${rows.map(r=>`<div class="row"><span>${esc(r[0])}</span><span><b>${r[1]}</b>${r[2]?`<i>${esc(r[2])}</i>`:''}</span></div>`).join('')}</div>`;
function renderDash(){
const st=FS.dash,now=Date.now();
const live=sessions.filter(s=>s.status==='active'&&match(s,st,{skipDate:true,skipStatus:true}));
const running=live.filter(s=>!isOver(s,now)),over=live.filter(s=>isOver(s,now));
const rows=sessions.filter(s=>match(s,st,{skipStatus:true}));
const nc=rows.filter(s=>s.status!=='cancelled');
const compl=rows.filter(s=>s.status==='completed').length,canc=rows.filter(s=>s.status==='cancelled').length;
$('#dashNote').textContent='Playing and Overtime are live. Every other count follows the date and filters above (press Search to apply) and leaves out cancelled entries.';
$('#statusTiles').innerHTML=
`<div class="tile" style="--tc:var(--cyan)"><span>Playing now</span><b>${running.length}</b><small>${sum(running,s=>s.players)} players</small></div>`+
`<div class="tile" style="--tc:var(--over)"><span>Overtime</span><b>${over.length}</b><small>waiting to be marked out</small></div>`+
`<div class="tile" style="--tc:var(--ok)"><span>Completed</span><b>${compl}</b><small>in this date range</small></div>`+
`<div class="tile" style="--tc:var(--muted)"><span>Cancelled</span><b>${canc}</b><small>in this date range</small></div>`+
`<div class="tile" style="--tc:var(--yellow-ink)"><span>Total check-ins</span><b>${nc.length}</b><small>${sum(nc,s=>s.players)} players</small></div>`;
const cnt=(arr,f)=>arr.filter(f).length,pl=(arr,f)=>sum(arr.filter(f),s=>s.players);
const tb=s=>s.baseMin||s.durationMin;
$('#countGrid').innerHTML=
cp('Customers',[['New customers',cnt(nc,s=>s.ctype==='new')],['Existing customers',cnt(nc,s=>s.ctype==='existing')],['Total players',sum(nc,s=>s.players)]])+
cp('Play area',AREA_KEYS.map(a=>[AREAS[a].label,cnt(nc,s=>s.area===a),pl(nc,s=>s.area===a)+' players']))+
cp('Socks size (players)',SOCKS.map(k=>[k==='No socks'?'No socks':'Size '+k,pl(nc,s=>s.socks===k)]))+
cp('Card type',CARDS.map(c=>[c+' card',cnt(nc,s=>s.card===c)]))+
cp('Birthday free play',[['Yes',cnt(nc,s=>s.bday)],['No (Premium card)',cnt(nc,s=>s.card==='Premium'&&!s.bday)],['No (Basic card)',cnt(nc,s=>s.card==='Basic')]])+
(me?cp('Payment',[['Pending',cnt(nc,s=>{const p=payInfo(s);return !!p&&p.status!=='paid'})],['Paid',cnt(nc,s=>{const p=payInfo(s);return !!p&&p.status==='paid'})]]):'')+
cp('Time booked',[['30 min',cnt(nc,s=>tb(s)===30)],['1 hour',cnt(nc,s=>tb(s)===60)],['2 hours',cnt(nc,s=>tb(s)===120)],['Custom',cnt(nc,s=>[30,60,120].indexOf(tb(s))<0)]]);
$('#runLabel').textContent=running.length+' running';
const box=$('#guests');
if(!loaded){box.innerHTML='<div class="empty"><strong>Loading guests...</strong></div>';return}
if(!running.length){box.innerHTML=`<div class="empty"><strong>Nobody is playing right now</strong>${me?'Tap \u201C+ New customer\u201D to check in a guest. Their countdown will show up here.':'Guests who are playing will show up here with their countdown.'}</div>`;return}
box.innerHTML=running.sort((a,b)=>endOf(a)-endOf(b)).map(cardHTML).join('');
}
function renderOver(){
const list=overdueList(Date.now()),box=$('#overGuests');
box.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty"><strong>No overtime guests</strong>When a timer reaches zero, the guest shows up here until they are marked out.</div>';
}
function doPause(id){
const s=getS(id);if(!s||!canWrite()||s.pausedAt)return;
B.patchGuest(id,{pausedAt:Date.now()}).catch(writeErr);toast(s.name+' paused. The timer is stopped.');
}
function doResume(id){
const s=getS(id);if(!s||!canWrite()||!s.pausedAt)return;const now=Date.now();
B.patchGuest(id,{pausedAt:null,pausedMs:(s.pausedMs||0)+(now-s.pausedAt)}).catch(writeErr);toast(s.name+' resumed. The timer is running.');
}
function cardClick(e){
const b=e.target.closest('[data-act]');if(!b||!me)return;
const id=b.closest('.guest').dataset.id,a=b.dataset.act;
if(a==='slip'){const s0=getS(id);if(s0)printSlips([s0]);return}
if(a==='pause')doPause(id);else if(a==='resume')doResume(id);else if(a==='extend')openExtend(id);else if(a==='cancel')openCancel(id);else if(a==='edit')openEdit(id);else if(a==='pay')openPayment(id);else openOut(id);
}
$('#guests').addEventListener('click',cardClick);
$('#overGuests').addEventListener('click',cardClick);
const LABEL={ok:'Playing',soon:'Ending soon',over:'Time\u2019s up'};
function tick(){
if(!appReady)return;
const now=Date.now();
if(currentPriceKey()!==lastPriceKey)rebuildSettings();
renderWa();
if(finOK&&!finIsOwner()){finOK=false;$('#finRoot').hidden=true}
$('#clock').textContent=new Date(now).toLocaleTimeString([], {hour:'numeric',minute:'2-digit',second:'2-digit'});
const sig=overdueList(now).map(s=>s.id+':'+endOf(s)).join('|');
if(sig!==lastOverSig){lastOverSig=sig;renderAll();return}
$$('.guest').forEach(el=>{
const fz=el.dataset.frozen;
if(fz!==''&&fz!==undefined){
const frem=+fz,fdur=(+el.dataset.dur)*60;
if(el.dataset.state!=='ok')el.dataset.state='ok';
$('.badge',el).textContent='Paused';$('.timer',el).textContent=fmtHMS(frem);
$('.track span',el).style.width=Math.min(100,Math.max(0,(fdur-frem)/fdur*100))+'%';
return;
}
const st=+el.dataset.start,en=+el.dataset.end,waiting=now<st;
const rem=waiting?Math.round((en-st)/1000):Math.round((en-now)/1000);
const state=waiting?'ok':(rem<=0?'over':rem<=settings.warnMin*60?'soon':'ok');
if(el.dataset.state!==state)el.dataset.state=state;
$('.badge',el).textContent=waiting?'Starts in '+fmtMin(Math.ceil((st-now)/60000)):(state==='over'&&rem<=-60?'Over '+fmtMin(Math.floor(-rem/60)):LABEL[state]);
$('.timer',el).textContent=(rem<0?'+':'')+fmtHMS(rem);
const sw=$('.stw',el);if(sw)sw.textContent=waiting?'Starts':'In';
$('.track span',el).style.width=waiting?'0%':Math.min(100,Math.max(0,(now-st)/(en-st)*100))+'%';
});
runReminders(now);
}
setInterval(tick,1000);
const dlg=$('#dlg'),edlg=$('#entryDlg'),bdlg=$('#bulkDlg');
function openDlg(html){const b=$('#dlgBody');b.innerHTML=html;b.onkeydown=null;b.onclick=null;b.oninput=null;if(!dlg.open)dlg.showModal()}
function closeDlg(){if(dlg.open)dlg.close()}
dlg.addEventListener('click',e=>{if(e.target===dlg)closeDlg()});
edlg.addEventListener('click',e=>{if(e.target===edlg)edlg.close()});
const opts=(list,sel)=>list.map(o=>`<option${o===sel?' selected':''}>${esc(o)}</option>`).join('');
const canWrite=()=>!!me;
function openOut(id){
const s=getS(id);if(!s||!canWrite())return;
const now=Date.now(),rem=Math.round((endOf(s)-now)/1000);
const line=rem>=0?'They still have '+fmtHMS(rem)+' left.':'They are over time by '+fmtMin(Math.ceil(-rem/60))+'.';
openDlg(`<h2>Mark out ${esc(s.name)}?</h2><p class="sub-line">${esc(line)} Time used: ${esc(fmtMin((now-s.startAt)/60000))} of ${esc(fmtMin(s.durationMin))}. They will move to Completed.</p>
<div class="dlg-actions"><button class="btn ghost" id="oNo">Keep playing</button><button class="btn primary" id="oOk">Mark out</button></div>`);
$('#oNo').onclick=closeDlg;
$('#oOk').onclick=()=>{const t=Date.now();B.patchGuest(id,Object.assign({status:'completed',endedAt:t,outBy:me.name},s.pausedAt?{pausedAt:null,pausedMs:(s.pausedMs||0)+(t-s.pausedAt)}:{})).catch(writeErr);closeDlg();toast(s.name+' marked out.')};
}
function openCancel(id){
const s=getS(id);if(!s||!canWrite())return;
openDlg(`<h2>Cancel ${esc(s.name)}?</h2><p class="sub-line">The entry moves to Cancelled and is never counted in any totals.</p>
<label class="field"><span>Reason</span><select id="cReason">${opts(REASONS)}</select></label>
<label class="field"><span>Note (optional)</span><input id="cNote" maxlength="120"></label>
<div class="dlg-actions"><button class="btn ghost" id="cNo">Back</button><button class="btn danger" id="cOk">Cancel entry</button></div>`);
$('#cNo').onclick=closeDlg;
$('#cOk').onclick=()=>{
const note=$('#cNote').value.trim();
B.patchGuest(id,{status:'cancelled',cancelledAt:Date.now(),outBy:me.name,cancelReason:$('#cReason').value+(note?' - '+note:'')}).catch(writeErr);
closeDlg();toast(s.name+' cancelled.');
};
}
function openExtend(id){
const s=getS(id);if(!s||!canWrite())return;const adm=isAdmin();
openDlg(`<h2>Add time for ${esc(s.name)}</h2><p class="sub-line">Now ends at ${esc(clockStr(endOf(s)))}.${adm?'':' The admin records any extra payment.'}</p>
<div class="chips" id="xChips">${[15,30,60].map(m=>`<button type="button" class="chip" data-m="${m}">+${m} min</button>`).join('')}</div>
<div class="two"><label class="field"><span>Minutes to add</span><input id="xMin" type="number" min="5" step="5" value="30"></label>
<label class="field adm"><span>Extra charge (${esc(settings.currency)})</span><input id="xPrice" type="number" min="0" step="1"></label></div>
<div class="dlg-actions"><button class="btn ghost" id="xNo">Cancel</button><button class="btn primary" id="xOk">Add time</button></div>`);
const min=$('#xMin'),price=$('#xPrice');let touched=false;
const calc=()=>{if(!touched)price.value=extPrice(s,Number(min.value)||0)};
const mark=()=>$$('#xChips .chip').forEach(c=>c.setAttribute('aria-pressed',String(Number(c.dataset.m)===Number(min.value))));
calc();mark();
$('#xChips').addEventListener('click',e=>{const c=e.target.closest('[data-m]');if(!c)return;min.value=c.dataset.m;touched=false;calc();mark()});
min.addEventListener('input',()=>{touched=false;calc();mark()});
price.addEventListener('input',()=>{touched=true});
$('#xNo').onclick=closeDlg;
$('#xOk').onclick=()=>{
const m=Math.round(Number(min.value));
if(!m||m<1){toast('Enter the minutes to add.',true);return}
const p=extPrice(s,m),paid=adm?num(price.value):p;
B.patchGuest(id,{},{inc:{durationMin:m},union:{extensions:{min:m,at:Date.now(),by:me.name}}}).catch(writeErr);
B.addExtBilling(id,paid,m).catch(()=>{});
closeDlg();toast(s.name+': added '+m+' min.');
};
}
function openEdit(id){
const s=getS(id);if(!s||!canWrite())return;
const curPm=isAdmin()?(cashOf(s)>=upiOf(s)&&cashOf(s)>0?'cash':upiOf(s)>0?'upi':''):'';
openDlg(`<h2>Edit ${esc(ticketStr(s.ticket))}</h2><p class="sub-line">Change any guest detail or the times. Changing the socks size, card, play area or birthday free play also updates the bill, even after the participant has finished. Use the Payment button for discounts and Paid / Pending.</p>
<label class="field"><span>Customer name</span><input id="eeName" maxlength="60" value="${esc(s.name)}"></label>
<label class="field"><span>WhatsApp reminder (needs the phone number)</span><select id="eeWa"><option value="no"${contactMeta[s.id]&&contactMeta[s.id].wa?'':' selected'}>No</option><option value="yes"${contactMeta[s.id]&&contactMeta[s.id].wa?' selected':''}>Yes</option></select></label>
<div class="two"><label class="field"><span>Phone</span><input id="eePhone" type="tel" maxlength="20" value="${esc(phoneOf(s))}"></label>
<label class="field"><span>Play area</span><select id="eeArea">${AREA_KEYS.map(a=>`<option value="${a}"${a===s.area?' selected':''}>${AREAS[a].label}</option>`).join('')}</select></label></div>
<label class="field"><span>Customer type</span><select id="eeType"><option value="new"${s.ctype==='new'?' selected':''}>New</option><option value="existing"${s.ctype==='existing'?' selected':''}>Existing</option></select></label>
<div class="two"><label class="field"><span>Card</span><select id="eeCard">${opts(CARDS,s.card)}</select></label>
<label class="field"><span>Socks size</span><select id="eeSock">${opts(SOCKS,s.socks)}</select></label></div>
<label class="field"><span>Payment method (Cash or UPI)</span><select id="eePm">${isAdmin()?`<option value=""${curPm?'':' selected'}>Not set</option>`:'<option value="">Leave as it is</option>'}<option value="cash"${curPm==='cash'?' selected':''}>Cash</option><option value="upi"${curPm==='upi'?' selected':''}>UPI</option></select></label>
<label class="field"><span>Birthday free play</span><select id="eeBday"><option value="no"${s.bday?'':' selected'}>No</option><option value="yes"${s.bday?' selected':''}>Yes</option></select></label>
<div class="lbl" style="margin-top:4px;color:var(--yellow-ink)">Time</div>
<div class="two"><label class="field"><span>Check-in time</span><input id="eeIn" type="datetime-local" value="${toLocalInput(s.startAt)}"></label>
<label class="field"><span>Booked time (minutes)</span><input id="eeMin" type="number" min="5" step="5" value="${s.durationMin}"></label></div>
${s.status==='completed'?`<label class="field"><span>Check-out time</span><input id="eeOut" type="datetime-local" value="${toLocalInput(s.endedAt||s.startAt)}"></label>`:''}
<label class="field"><span>Remark</span><input id="eeRem" maxlength="160" value="${esc(s.remark)}"></label>
<div class="dlg-actions"><button class="btn ghost" id="eeNo">Cancel</button><button class="btn primary" id="eeOk">Save changes</button></div>`);
$('#eeNo').onclick=closeDlg;
$('#eeOk').onclick=()=>{
const n=$('#eeName').value.trim();if(!n){toast('Name cannot be empty.',true);return}
const sIn=new Date($('#eeIn').value).getTime(),mins=Math.round(Number($('#eeMin').value));
if(!sIn){toast('Enter a valid check-in time.',true);return}
if(!mins||mins<5){toast('Booked time must be at least 5 minutes.',true);return}
const card=$('#eeCard').value,f={name:n,area:$('#eeArea').value,ctype:$('#eeType').value,card,
socks:$('#eeSock').value,bday:card==='Premium'&&$('#eeBday').value==='yes',remark:$('#eeRem').value.trim(),
startAt:sIn,durationMin:mins,editedBy:me.name,editedAt:Date.now()};
if(s.status==='completed'&&$('#eeOut')){const o=new Date($('#eeOut').value).getTime();if(o&&o<sIn){toast('Check-out must be after check-in.',true);return}if(o)f.endedAt=o}
B.patchGuest(id,f).catch(writeErr);
B.saveContact(id,{phone:$('#eePhone').value.trim(),startAt:sIn,wa:$('#eeWa').value==='yes'&&!!$('#eePhone').value.trim()}).catch(()=>{});
const changed=f.area!==s.area||f.card!==s.card||f.ctype!==s.ctype||f.socks!==s.socks||f.bday!==s.bday;
if(changed){
const nb=calcBill({area:f.area,card:f.card,ctype:f.ctype,socks:f.socks,bday:f.bday,players:s.players},s.baseMin||s.durationMin,{t:'none',v:0},pricesAt(s.startAt));
B.updateItems(id,{play:nb.play,socks:nb.sock,card:nb.card}).catch(writeErr);
}
const pm=$('#eePm').value;
if(pm&&(!isAdmin()||pm!==curPm))B.setPayMethod(id,pm).catch(writeErr);
closeDlg();toast(changed?'Saved. The bill was updated for the changes.':'Saved.');
};
}
function openDelete(id){
const s=getS(id);if(!s||!isAdmin())return;
openDlg(`<h2>Delete this record?</h2><p class="sub-line">${esc(s.name)} (${esc(dateStr(s.startAt))}) will be removed from every page and report. This cannot be undone. Use Cancel instead if the guest simply did not play.</p>
<div class="dlg-actions"><button class="btn ghost" id="dNo">Keep it</button><button class="btn danger" id="dOk">Delete record</button></div>`);
$('#dNo').onclick=closeDlg;
$('#dOk').onclick=()=>{B.deleteGuest(id).catch(writeErr);B.deleteBilling(id).catch(()=>{});B.deleteContact(id).catch(()=>{});closeDlg();toast('Record deleted.')};
}
function openPayment(id){
const s=getS(id);if(!s||!me)return;
const pi=payInfo(s);
if(!pi){toast('Payment details are still loading. Try again in a moment.',true);return}
const adm=isAdmin(),b=adm?bl(s):{};
const base=b.play||0,other=(b.socks||0)+(b.card||0),ext=b.extTotal||0;
const P={disc:b.discType==='amt'?'custom':b.discType==='pct'?([5,10,15,20].indexOf(Number(b.discVal))>=0?String(Number(b.discVal)):'custom'):'none',
dcType:b.discType==='amt'?'amt':'pct',dcVal:b.discVal||0,pay:pi.status!=='paid'?'pending':((b.upi||0)>(b.cash||0)?'upi':'cash'),touched:false};
if(!adm)P.disc='keep';
openDlg(`<h2>Payment: ${esc(s.name)}</h2><p class="sub-line">${esc(ticketStr(s.ticket))} \u00B7 ${s.players} player${s.players>1?'s':''} \u00B7 ${esc(AREAS[s.area].label)}</p>
<div class="bill" id="pBill"></div>
<div class="lbl">Discount (play time only)${adm?'':' \u2014 leave on \u201CNo change\u201D to keep the current discount'}</div>
<div class="chips">${(adm?['none','5','10','15','20','custom']:['keep','none','5','10','15','20','custom']).map(v=>`<button type="button" class="chip" data-pd="${v}">${v==='keep'?'No change':v==='none'?'No discount':v==='custom'?'Custom':v+'%'}</button>`).join('')}</div>
<div class="two" id="pCustom" hidden><label class="field"><span>Custom discount</span><input id="pDcVal" type="number" min="0" step="1" value="${P.dcVal}"></label>
<label class="field"><span>Type</span><select id="pDcType"><option value="pct"${P.dcType==='pct'?' selected':''}>Percent (%)</option><option value="amt"${P.dcType==='amt'?' selected':''}>Amount (${esc(settings.currency)})</option></select></label></div>
${adm?`<label class="field"><span>Adjustment (${esc(settings.currency)}, can be negative)</span><input id="pAdj" type="number" step="1" value="${b.adjust||0}"></label>`:''}
<div class="lbl" style="color:var(--yellow-ink)">Payment received</div>
<div class="chips"><button type="button" class="chip" data-pp="pending">Pending</button><button type="button" class="chip" data-pp="cash">Paid by Cash</button><button type="button" class="chip" data-pp="upi">Paid by UPI</button><button type="button" class="chip" data-pp="part">Part payment</button><button type="button" class="chip" data-pp="wallet">From prepaid card</button></div>
<div id="pWalletWrap" hidden><label class="field"><span>Prepaid card number</span><input id="pWalletCard" autocomplete="off" maxlength="40"></label><p class="hintline" id="pWalletInfo"></p></div>
<div class="two" id="pPartWrap" hidden><label class="field"><span>Cash amount received now</span><input id="pPartCash" type="number" min="0" step="1" inputmode="decimal"></label>
<label class="field"><span>UPI amount received now</span><input id="pPartUpi" type="number" min="0" step="1" inputmode="decimal"></label></div>
${pi.status==='partial'?`<p class="hint" style="margin:0 0 10px">Part of the bill was received earlier. Choose Paid by Cash or Paid by UPI when the rest has been received.</p>`:''}
<div class="dlg-actions"><button class="btn ghost" id="pNo">Cancel</button><button class="btn primary" id="pOk">Save</button></div>`);
const dcn=()=>P.disc==='none'?{t:'none',v:0}:P.disc==='custom'?{t:$('#pDcType').value==='amt'?'amt':'pct',v:num($('#pDcVal').value)}:{t:'pct',v:Number(P.disc)};
const discAmt=()=>{const d=dcn();return d.t==='pct'?Math.round(base*Math.min(100,d.v)/100):d.t==='amt'?Math.min(base,Math.round(d.v)):0};
const calc=()=>{
let bill=pi.bill,d=0,adj=0,total=0;
if(adm){d=discAmt();adj=Number($('#pAdj').value)||0;total=base-d+other;bill=total+ext+adj}
const already=adm?Math.min(bill,b.paidAmount||0):Math.min(pi.bill,pi.bill-pi.due);
const wCard=($('#pWalletCard')&&$('#pWalletCard').value||'').trim(),wRow=wallets[wCard];
const walletUse=P.pay==='wallet'?Math.min(wRow?wRow.balance:0,Math.max(0,bill-already)):0;
const partNow=P.pay==='part'?num($('#pPartCash').value)+num($('#pPartUpi').value):0;
const after=!P.touched?Math.max(0,bill-already):P.pay==='wallet'?Math.max(0,bill-already-walletUse):P.pay==='part'?Math.max(0,bill-already-partNow):P.pay!=='pending'?0:bill;
$('#pPartWrap').hidden=P.pay!=='part';
$('#pWalletWrap').hidden=P.pay!=='wallet';
if(P.pay==='wallet')$('#pWalletInfo').textContent=!wCard?'':wRow?(wRow.name||'Card')+' \u00B7 balance '+money(wRow.balance)+' \u00B7 will take '+money(walletUse):'Card not found';
$$('#dlgBody [data-pp]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.pp===P.pay)));
$$('#dlgBody [data-pd]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.pd===P.disc)));
$('#pCustom').hidden=P.disc!=='custom';
if(adm){
$('#pBill').innerHTML=`<div class="r"><span>Play fees</span><b>${money(b.play||0)}</b></div><div class="r"><span>Socks</span><b>${money(b.socks||0)}</b></div>`+
(b.card?`<div class="r"><span>Card (new customer)</span><b>${money(b.card)}</b></div>`:'')+(ext?`<div class="r"><span>Extra time</span><b>${money(ext)}</b></div>`:'')+
(d?`<div class="r"><span>Discount on play time</span><b>\u2212${money(d)}</b></div>`:'')+(adj?`<div class="r"><span>Adjustment</span><b>${money(adj)}</b></div>`:'')+
(P.pay==='part'?`<div class="r"><span>Received now</span><b>${money(partNow)}</b></div>`:'')+`<div class="r tot"><span>Bill amount</span><b>${money(bill)}</b></div><div class="r"><span>Amount due after saving</span><b>${money(after)}</b></div>`;
}else{
$('#pBill').innerHTML=`<div class="r"><span>Bill amount</span><b>${money(pi.bill)}</b></div><div class="r"><span>Payment now</span><b>${STATUS_LABEL[pi.status]}</b></div>`+
(P.disc!=='keep'?`<div class="r"><span>Discount</span><b>${P.disc==='none'?'Will be removed':'Will be applied'} when you save</b></div>`:'')+
(P.pay==='part'?`<div class="r"><span>Received now</span><b>${money(partNow)}</b></div>`:'')+
`<div class="r tot"><span>Amount to collect</span><b>${money(after)}</b></div>`;
}
return {d,adj,total,bill,already,walletUse,wCard};
};
calc();
const body=$('#dlgBody');
body.oninput=calc;
body.onclick=e=>{
const pd=e.target.closest('[data-pd]');if(pd){P.disc=pd.dataset.pd;calc();return}
const pp=e.target.closest('[data-pp]');if(pp){P.pay=pp.dataset.pp;P.touched=true;calc()}
};
$('#pNo').onclick=closeDlg;
$('#pOk').onclick=()=>{
const r=calc();
let pc=0,pu=0;
if(P.touched&&P.pay==='part'){
pc=num($('#pPartCash').value);pu=num($('#pPartUpi').value);
if(pc+pu<=0){toast('Enter the cash or UPI amount received now.',true);return}
if((adm||P.disc==='keep')&&pc+pu>(adm?Math.max(0,r.bill-r.already):pi.due)+0.001){toast('The amount is more than what is still due.',true);return}
}
if(P.touched&&P.pay==='wallet'){
if(!wallets[r.wCard]){toast('Card not found.',true);return}
if(r.walletUse<=0){toast('Nothing to take from this card (no balance, or nothing due).',true);return}
}
const addPart=()=>B.addPayment(id,{cash:pc,upi:pu,by:me.name});
const payWallet=()=>B.walletPay(id,r.wCard,r.walletUse,me.name);
if(adm){
const d=dcn();let paidAmt,cash=b.cash||0,upi=b.upi||0,card=b.cardAmt||0;
if(!P.touched||P.pay==='part'||P.pay==='wallet'){
paidAmt=r.already;let over=cash+upi+card-paidAmt;
if(over>0){const t1=Math.min(cash,over);cash-=t1;over-=t1;const t2=Math.min(upi,over);upi-=t2;over-=t2;card=Math.max(0,card-over)}
}else if(P.pay==='pending'){paidAmt=0;cash=0;upi=0;card=0}
else{paidAmt=r.bill;cash=P.pay==='cash'?r.bill:0;upi=P.pay==='upi'?r.bill:0;card=0}
B.setBilling(id,{startAt:s.startAt,discType:d.t,discVal:d.v,discount:r.d,total:r.total,adjust:r.adj,paidAmount:paidAmt,cash,upi,cardAmt:card,offer:(d.t===(b.discType||'none')&&d.v===(b.discVal||0))?(b.offer||null):null,paidAt:Date.now(),paidBy:me.name}).then(()=>P.touched&&P.pay==='part'?addPart():P.touched&&P.pay==='wallet'?payWallet():null).catch(writeErr);
}else{
const doPay=()=>P.pay==='part'?addPart():P.pay==='wallet'?payWallet():B.setPaid(id,P.pay!=='pending',me.name,P.pay==='upi'?'upi':'cash');
if(P.disc!=='keep'){const d=dcn();B.setDiscount(id,d).then(()=>P.touched?doPay():null).catch(writeErr)}
else if(P.touched){doPay().catch(writeErr)}
}
closeDlg();toast(P.touched||adm||P.disc!=='keep'?'Saved.':'No change.');
};
}
function nextTicket(offset){
const f=startOfDay(Date.now());
return sessions.filter(s=>s.startAt>=f).reduce((m,s)=>Math.max(m,s.ticket||0),0)+1+(offset||0);
}
function commitGuest(g,ticket,now){
const id=uid(),adm=isAdmin();
const dc={t:g.discType||'none',v:g.discVal||0};
const b=calcBill(g,g.min,dc,pricesAt(now));
const guest=norm({id,ticket,area:g.area,name:g.name,players:g.players,ctype:g.ctype,card:g.card,bday:g.card==='Premium'&&g.bday,
socks:g.socks,remark:g.remark,baseMin:g.min,durationMin:g.min,startAt:now,extensions:[],status:'active',by:me.name});
B.createGuest(guest).then(()=>{
if(g.phone)B.saveContact(id,{phone:g.phone,startAt:now,wa:!!g.wa}).catch(()=>{});
B.createBilling(id,{startAt:now,play:b.play,socks:b.sock,card:b.card,discount:b.discount,discType:dc.t,discVal:dc.v,total:b.total,
paid:!!g.paid,payMethod:g.payMethod||'cash',cashAmt:g.cashAmt,upiAmt:g.upiAmt,offer:g.offer,paidBy:me.name}).then(()=>g.walletCard?B.walletPay(id,g.walletCard,g.walletAmt,me.name):null).catch(writeErr);
}).catch(writeErr);
return guest;
}
function offerBlock(){
const os=activeOffers();if(!os.length)return '';
return `<div class="lbl">Offer</div>${chipRow('offer',['none'].concat(os.map(o=>o.id)),v=>v==='none'?'No offer':(os.find(o=>o.id===v)||{}).name||v)}<p class="hintline" id="offerNote"></p><label class="check" id="idWrap" hidden><input type="checkbox" id="eIdSeen"><span>ID card seen and checked</span></label>`;
}
const chipRow=(key,items,fmt)=>`<div class="chips">${items.map(v=>`<button type="button" class="chip" data-k="${key}" data-v="${esc(v)}">${esc(fmt?fmt(v):v)}</button>`).join('')}</div>`;
function openEntry(preset){
if(!canWrite())return;
entry={area:lastArea,ctype:'new',min:60,card:'Basic',bday:false,socks:'No socks',disc:'none',pay:'pending',players:1,startTouched:false,offer:'none'};
if(preset&&preset.area)Object.assign(entry,{area:preset.area,min:preset.min||60,socks:preset.socks||'No socks',card:preset.card||'Basic',ctype:preset.ctype||'new'});
if(preset&&preset.bookingId)entry.bookingId=preset.bookingId;
$('#entryBody').innerHTML=`
<div class="dlg-head"><h2>New check-in</h2><button class="xbtn" data-close aria-label="Close">\u2715</button></div>
<div class="lbl">Play area</div><div class="atiles">
<button type="button" class="atile" data-k="area" data-v="trampoline"><b>Trampoline</b><span>Jump zone</span></button>
<button type="button" class="atile soft" data-k="area" data-v="softplay"><b>Soft play</b><span>Little ones</span></button></div>
<div class="lbl">Customer</div>${chipRow('ctype',['new','existing'],v=>v==='new'?'New customer':'Existing customer')}
<div class="two"><label class="field"><span>Customer name</span><input id="eName" list="nameList" autocomplete="off" maxlength="60" placeholder="Type the name"></label>
<label class="field"><span>Phone (optional)</span><input id="ePhone" type="tel" autocomplete="off" maxlength="20" inputmode="tel"></label></div>
<label class="check" id="waWrap"><input type="checkbox" id="eWa"><span>Send a WhatsApp reminder when time is nearly up (default: No)</span></label>
<p class="hintline" id="eHint"></p>
<div class="lbl">Time</div>${chipRow('min',[30,60,120,'custom'],v=>v==='custom'?'Custom':v===30?'30 min':v===60?'1 hour':'2 hours')}
<label class="field" id="eCustomWrap" hidden><span>Custom minutes</span><input id="eMin" type="number" min="5" step="5" value="45" inputmode="numeric"></label>
<div class="lbl">Check-in time (when the participant goes in)</div>
<div class="two"><label class="field"><span>Goes in at</span><input id="eStart" type="datetime-local"></label>
<div class="field"><span>Quick change</span><div class="acts"><button type="button" class="mini" data-st="0">Now</button><button type="button" class="mini" data-st="5">+5 min</button><button type="button" class="mini" data-st="10">+10 min</button><button type="button" class="mini" data-st="15">+15 min</button></div></div></div>
<div class="lbl" id="cardLbl">Card type</div>${chipRow('card',CARDS)}
<div id="bdayWrap" hidden><div class="lbl">Birthday free play (one player plays free)</div>${chipRow('bday',['no','yes'],v=>v==='yes'?'Yes':'No')}</div>
<div class="lbl">Socks size</div>${chipRow('socks',SOCKS)}
${offerBlock()}<div><div class="lbl">Discount (on play time only)</div>${chipRow('disc',['none',5,10,15,20,'custom'],v=>v==='none'?'No discount':v==='custom'?'Custom':v+'%')}
<div class="two" id="dcWrap" hidden><label class="field"><span>Custom discount</span><input id="dcVal" type="number" min="0" step="1" value="0" inputmode="decimal"></label>
<label class="field"><span>Type</span><select id="dcType"><option value="pct">Percent (%)</option><option value="amt">Amount (${esc(settings.currency)})</option></select></label></div></div>
<label class="field"><span>Remark (optional)</span><textarea id="eRem" maxlength="160" placeholder="Wristband number, party, allergies..."></textarea></label>
<div class="bill" id="eBill"></div>
<div class="lbl" style="color:var(--yellow-ink)">Payment received</div>${chipRow('pay',['pending','cash','upi','part','wallet'],v=>PAYCHIP[v])}
<div id="walletWrap" hidden><label class="field"><span>Prepaid card number</span><input id="eWalletCard" autocomplete="off" maxlength="40"></label><p class="hintline" id="walletInfo"></p></div>
<div class="two" id="partWrap" hidden><label class="field"><span>Cash amount received</span><input id="ePartCash" type="number" min="0" step="1" inputmode="decimal"></label>
<label class="field"><span>UPI amount received</span><input id="ePartUpi" type="number" min="0" step="1" inputmode="decimal"></label></div>
<div class="dlg-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn primary big" id="eGo">Start timer</button></div>`;
const nm=customers();
$('#nameList').innerHTML=Object.keys(nm).slice(0,400).map(k=>`<option value="${esc(nm[k].name)}"></option>`).join('');
edlg.showModal();syncEntry();
if(preset&&preset.bookingId){$('#eName').value=preset.name||'';$('#ePhone').value=preset.phone||'';$('#eRem').value=preset.remark||''}
$('#eStart').value=toLocalInput(Date.now());
clearInterval(entryClock);entryClock=setInterval(()=>{if(entry&&!entry.startTouched&&edlg.open&&$('#eStart')){$('#eStart').value=toLocalInput(Date.now());syncEntry()}},15000);
setTimeout(()=>{try{$('#eName').focus()}catch(e){}},50);
}
const entryPr=()=>pricesAt(entry&&entry.startTouched?(new Date($('#eStart').value).getTime()||Date.now()):Date.now());
const entryMin=()=>entry.min==='custom'?(parseInt($('#eMin').value,10)||0):entry.min;
const entryStart=()=>entry&&entry.startTouched?(new Date($('#eStart').value).getTime()||Date.now()):Date.now();
const curOffer=()=>entry.offer&&entry.offer!=='none'?getOffers().find(x=>x.id===entry.offer):null;
function entryDisc(){
const o=curOffer();
if(o){const r=offerOk(o,entryStart(),entry.area,entryMin());return r.ok?{t:'pct',v:Number(o.pct)||0}:{t:'none',v:0}}
if(entry.disc==='none')return {t:'none',v:0};
if(entry.disc==='custom')return {t:$('#dcType').value==='amt'?'amt':'pct',v:num($('#dcVal').value)};
return {t:'pct',v:Number(entry.disc)};
}
function syncEntry(){
if(entry.card!=='Premium')entry.bday=false;
$$('#entryBody [data-k]').forEach(b=>{
let cur=entry[b.dataset.k];if(b.dataset.k==='bday')cur=cur?'yes':'no';
b.setAttribute('aria-pressed',String(String(cur)===b.dataset.v));
});
const on=$('#offerNote');
if(on){
const o=curOffer();
if(!o){on.textContent='';$('#idWrap').hidden=true}
else{const r=offerOk(o,entryStart(),entry.area,entryMin());on.textContent=r.ok?o.name+': '+o.pct+'% off play time applied.':'Not valid for this check-in: '+r.why;on.style.color=r.ok?'var(--ok)':'var(--over)';$('#idWrap').hidden=!(r.ok&&o.needId)}
}
$('#bdayWrap').hidden=entry.card!=='Premium';
$('#eCustomWrap').hidden=entry.min!=='custom';
$('#partWrap').hidden=entry.pay!=='part';
$('#walletWrap').hidden=entry.pay!=='wallet';
if(entry.pay==='wallet'){const wc=($('#eWalletCard').value||'').trim(),w=wallets[wc];$('#walletInfo').textContent=!wc?'':w?(w.name||'Card')+' \u00B7 balance '+money(w.balance):'Card not found';}
$('#dcWrap').hidden=entry.disc!=='custom';
$('#cardLbl').textContent=entry.ctype==='new'?'Card type (new card)':'Card type (their existing card)';
const min=entryMin(),b=calcBill(entry,min,entryDisc(),entryPr()),m=money;
const rows=[`<div class="r"><span>${esc(AREAS[entry.area].label)} \u00B7 ${esc(min?fmtMin(min):'-')}</span><b>${b.freeN?'Free (birthday)':m(b.fee)}</b></div>`];
if(b.sock)rows.push(`<div class="r"><span>Socks (${esc(entry.socks)})</span><b>${m(b.sockUnit)}</b></div>`);
if(b.discount)rows.push(`<div class="r"><span>Discount on play time</span><b>\u2212${m(b.discount)}</b></div>`);
if(b.card)rows.push(`<div class="r"><span>${esc(entry.card)} card (new customer)</span><b>${m(b.card)}</b></div>`);
rows.push(`<div class="r tot"><span>Bill amount</span><b>${m(b.total)}</b></div>`);
if(entry.pay==='part'){
const pc=num($('#ePartCash').value),pu=num($('#ePartUpi').value),rec=pc+pu;
rows.push(`<div class="r"><span>Cash received</span><b>${m(pc)}</b></div><div class="r"><span>UPI received</span><b>${m(pu)}</b></div><div class="r"><span>Total received</span><b>${m(rec)}</b></div>`);
rows.push(`<div class="r"><span>Amount due after payment</span><b>${m(Math.max(0,b.total-rec))}</b></div>`);
if(rec>b.total)rows.push(`<div class="r"><span style="color:var(--over)">Received is more than the bill</span><b></b></div>`);
}else rows.push(`<div class="r"><span>Amount due after payment</span><b>${entry.pay==='pending'?m(b.total):entry.pay==='wallet'?m(Math.max(0,b.total-Math.min(b.total,(wallets[($('#eWalletCard').value||'').trim()]||{balance:0}).balance))):m(0)}</b></div>`);
$('#eBill').innerHTML=rows.join('');
}
edlg.addEventListener('close',()=>{clearInterval(entryClock)});
edlg.addEventListener('click',e=>{
if(e.target.closest('[data-close]')){edlg.close();return}
const stb=e.target.closest('[data-st]');
if(stb){const n=Number(stb.dataset.st);$('#eStart').value=toLocalInput(Date.now()+n*60000);entry.startTouched=n>0;syncEntry();return}
const k=e.target.closest('[data-k]');
if(k){const key=k.dataset.k,v=k.dataset.v;
if(key==='min')entry.min=v==='custom'?'custom':Number(v);
else if(key==='disc'){entry.disc=(v==='none'||v==='custom')?v:Number(v);if(entry.disc!=='none')entry.offer='none'}
else if(key==='offer'){entry.offer=v;if(v!=='none')entry.disc='none'}
else if(key==='bday')entry.bday=v==='yes';
else entry[key]=v;
if(key==='area')lastArea=v;
if(key==='ctype'||key==='card')nameHint();
syncEntry();return}
if(e.target.id==='eGo')startGuest();
});
edlg.addEventListener('input',e=>{
const id=e.target.id;
if(id==='eStart'){entry.startTouched=true;syncEntry();return}
if(id==='eName'){nameHint(true)}
else syncEntry();
});
edlg.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target.id==='eName'||e.target.id==='ePhone')){e.preventDefault();startGuest()}});
function nameHint(fill){
const n=$('#eName').value.trim(),h=$('#eHint');
if(!n){h.textContent='';return}
const c=findCustomer(n);
if(entry.ctype==='existing'){
if(c){
h.textContent=`Found: ${c.visits} earlier visit${c.visits>1?'s':''}, last on ${dateStr(c.last)}, ${c.card} card.`;
if(fill){if(!$('#ePhone').value&&c.phone)$('#ePhone').value=c.phone;entry.card=c.card;if(entry.socks==='No socks'&&c.socks)entry.socks=c.socks;syncEntry()}
}else h.textContent='No earlier visit found with this name. You can still continue.';
}else h.textContent=c?`This name already exists (${c.visits} visit${c.visits>1?'s':''}). Switch to "Existing customer" if it is the same person.`:'';
}
function startGuest(){
if(!canWrite()||!entry)return;
const name=$('#eName').value.trim();
if(!name){toast('Enter the customer name first.',true);$('#eName').focus();return}
const min=entryMin();
if(!min||min<5){toast('Enter at least 5 minutes.',true);return}
const dc=entryDisc(),adm=isAdmin();
let startAt=Date.now();
if(entry.startTouched){
startAt=new Date($('#eStart').value).getTime();
if(!startAt){toast('Enter a valid check-in time.',true);return}
if(Math.abs(startAt-Date.now())>24*3600000){toast('The check-in time must be within 24 hours of now. Check the date.',true);return}
}
const wantWa=!!($('#eWa')&&$('#eWa').checked);
if(wantWa&&!$('#ePhone').value.trim()){toast('Enter the phone number to send a WhatsApp reminder.',true);return}
const off=curOffer();
if(off){
const orr=offerOk(off,startAt,entry.area,min);
if(!orr.ok){toast(off.name+' is not valid for this check-in: '+orr.why,true);return}
if(off.needId&&!$('#eIdSeen').checked){toast('Tick "ID card seen and checked" to give the '+off.name+'.',true);return}
}
let wc,wamt;
if(entry.pay==='wallet'){
wc=($('#eWalletCard').value||'').trim();const w=wallets[wc];
if(!w){toast('Card not found. Check the number or create it under Prepaid cards.',true);return}
wamt=Math.min(w.balance,calcBill(entry,min,dc,entryPr()).total);
if(wamt<=0){toast('This card has no balance.',true);return}
}
const part=entry.pay==='part';let pc=0,pu=0;
if(part){
pc=num($('#ePartCash').value);pu=num($('#ePartUpi').value);
if(pc+pu<=0){toast('Enter the cash or UPI amount received, or choose Pending.',true);return}
if(pc+pu>calcBill(entry,min,dc,entryPr()).total){toast('The amount received is more than the bill.',true);return}
}
const g=commitGuest({area:entry.area,name,phone:$('#ePhone').value.trim(),players:entry.players,ctype:entry.ctype,card:entry.card,bday:entry.bday,
socks:entry.socks,remark:$('#eRem').value.trim(),min,discType:dc.t,discVal:dc.v,offer:off?off.name:undefined,wa:wantWa,walletCard:wc,walletAmt:wamt,
paid:entry.pay==='cash'||entry.pay==='upi',payMethod:entry.pay==='upi'?'upi':'cash',cashAmt:part?pc:undefined,upiAmt:part?pu:undefined},nextTicket(0),startAt);
if(entry.bookingId)B.patchBooking(entry.bookingId,{status:'checked_in',guest_id:g.id}).catch(writeErr);
edlg.close();
toast(`${name} checked in: ${AREAS[g.area].label}, ${fmtMin(min)}.`+(startAt>Date.now()+60000?' Starts at '+clockStr(startAt)+'.':''));
if(tab!=='dash'&&tab!=='over')switchTab('dash');
}
$('#newBtn').addEventListener('click',openEntry);
const newRow=prev=>({name:'',phone:'',players:1,area:prev?prev.area:lastArea,min:prev?prev.min:'60',custom:prev?prev.custom:45,ctype:prev?prev.ctype:'new',card:prev?prev.card:'Basic',
bday:'no',socks:prev?prev.socks:'No socks',remark:'',disc:'none',dcVal:0,dcType:'pct',start:'',offer:'none',wa:'no'});
let bulkPay='pending';
function rowCalc(r){
const min=r.min==='custom'?(parseInt(r.custom,10)||0):Number(r.min);
const st=r.start?(new Date(r.start).getTime()||Date.now()):(bulkStartTouched?(new Date($('#bStart').value).getTime()||Date.now()):Date.now());
const off=r.offer&&r.offer!=='none'?getOffers().find(x=>x.id===r.offer):null;
let dc,orr=null;
if(off){orr=offerOk(off,st,r.area,min);dc=orr.ok?{t:'pct',v:Number(off.pct)||0}:{t:'none',v:0}}
else dc=r.disc==='none'?{t:'none',v:0}:r.disc==='custom'?{t:r.dcType==='amt'?'amt':'pct',v:num(r.dcVal)}:{t:'pct',v:Number(r.disc)};
const b=calcBill({area:r.area,card:r.card,ctype:r.ctype,socks:r.socks,bday:r.card==='Premium'&&r.bday==='yes',players:1},min,dc,pricesAt(st));
return {min,dc,b,off,orr,st};
}
function bulkOfferFields(r,sel){
const os=activeOffers();
return (os.length?`<label class="field"><span>Offer</span>${sel('offer',['none'].concat(os.map(o=>o.id)),v=>v==='none'?'No offer':(os.find(o=>o.id===v)||{}).name||v)}</label><p class="hintline" data-offnote style="grid-column:1/-1;margin:0"></p>`:'')+
`<label class="field"><span>WhatsApp reminder</span>${sel('wa',['no','yes'],v=>v==='yes'?'Yes':'No')}</label>`;
}
function rowHTML(r,i){
const sel=(f,list,fmt)=>`<select data-f="${f}">${list.map(v=>`<option value="${esc(v)}"${String(r[f])===String(v)?' selected':''}>${esc(fmt?fmt(v):v)}</option>`).join('')}</select>`;
return `<div class="brow" data-i="${i}">
<div class="brow-h"><b>Participant ${i+1}</b><button class="mini bad" data-bdel="${i}">Remove</button></div>
<div class="bgrid">
<label class="field"><span>Name</span><input data-f="name" maxlength="60" value="${esc(r.name)}" placeholder="Participant name"></label>
<label class="field"><span>Phone</span><input data-f="phone" type="tel" maxlength="20" value="${esc(r.phone)}"></label>
<label class="field"><span>Play area</span>${sel('area',AREA_KEYS,v=>AREAS[v].label)}</label>
<label class="field"><span>Time</span>${sel('min',['30','60','120','custom'],v=>v==='custom'?'Custom':v==='30'?'30 min':v==='60'?'1 hour':'2 hours')}</label>
<label class="field" data-cw${r.min==='custom'?'':' hidden'}><span>Custom minutes</span><input data-f="custom" type="number" min="5" step="5" value="${esc(r.custom)}"></label>
<label class="field"><span>Customer</span>${sel('ctype',['new','existing'],v=>v==='new'?'New':'Existing')}</label>
<label class="field"><span>Card</span>${sel('card',CARDS)}</label>
<label class="field" data-bw${r.card==='Premium'?'':' hidden'}><span>Birthday free play</span>${sel('bday',['no','yes'],v=>v==='yes'?'Yes':'No')}</label>
<label class="field"><span>Socks</span>${sel('socks',SOCKS)}</label>
<label class="field" style="grid-column:1/-1"><span>Check-in time for this participant (leave empty to use the group time above)</span><input data-f="start" type="datetime-local" value="${esc(r.start)}"></label>
<label class="field" style="grid-column:1/-1"><span>Remark</span><input data-f="remark" maxlength="160" value="${esc(r.remark)}"></label>
</div>
<div class="bpay"><div class="bgrid">${bulkOfferFields(r,sel)}
<label class="field"><span>Discount (play time only)</span>${sel('disc',['none','5','10','15','20','custom'],v=>v==='none'?'None':v==='custom'?'Custom':v+'%')}</label>
<div class="field" data-dw${r.disc==='custom'?'':' hidden'}><span>Custom discount</span><div class="two" style="gap:6px"><input data-f="dcVal" type="number" min="0" step="1" value="${esc(r.dcVal)}">${sel('dcType',['pct','amt'],v=>v==='pct'?'%':'\u20B9')}</div></div>
<div class="field"><span>Bill amount</span><div class="bval" data-due>-</div></div>
</div></div></div>`;
}
function renderBulk(){
$('#bulkRows').innerHTML=bulk.map(rowHTML).join('');
bulk.forEach((r,i)=>updateRow(i));updateBulkTotals();
}
function updateRow(i){
const r=bulk[i],el=$(`.brow[data-i="${i}"]`);if(!el)return;
const c=rowCalc(r);
$('[data-bw]',el).hidden=r.card!=='Premium';
const cw=$('[data-cw]',el);if(cw)cw.hidden=r.min!=='custom';
const dw=$('[data-dw]',el);if(dw)dw.hidden=r.disc!=='custom';
const due=$('[data-due]',el);if(due)due.textContent=money(c.b.total);
const nt=$('[data-offnote]',el);
if(nt){const o=c.off;nt.textContent=!o?'':(c.orr.ok?o.name+': '+o.pct+'% off play time applied.':'Not valid for this check-in: '+c.orr.why);nt.style.color=o&&c.orr.ok?'var(--ok)':'var(--over)'}
}
function syncBulkPay(){$$('#bulkBody [data-bpay]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.bpay===bulkPay)))}
function updateBulkTotals(){
const rows=bulk.filter(r=>r.name.trim()),cs=rows.map(rowCalc),total=sum(cs,c=>c.b.total);
syncBulkPay();
const iw=$('#bIdWrap');if(iw)iw.hidden=!cs.some(c=>c.off&&c.orr.ok&&c.off.needId);
$('#bPartWrap').hidden=bulkPay!=='part';
let tail;
if(bulkPay==='part'){
const pc=num($('#bpCash').value),pu=num($('#bpUpi').value),rec=pc+pu;
tail=`<div class="r"><span>Cash received</span><b>${money(pc)}</b></div><div class="r"><span>UPI received</span><b>${money(pu)}</b></div><div class="r"><span>Total received</span><b>${money(rec)}</b></div>`+
`<div class="r tot"><span>Amount due after payment</span><b>${money(Math.max(0,total-rec))}</b></div>`+
(rec>total?`<div class="r"><span style="color:var(--over)">Received is more than the total bill</span><b></b></div>`:'')+
`<div class="r"><span>How it is shared</span><b>Filled participant by participant, cash first</b></div>`;
}else tail=`<div class="r tot"><span>Amount due after payment</span><b>${bulkPay!=='pending'?money(0):money(total)}</b></div>`;
$('#bulkTot').innerHTML=`<div class="r"><span>Participants</span><b>${rows.length}</b></div>`+
`<div class="r"><span>Total bill amount</span><b>${money(total)}</b></div>`+tail;
}
function openBulk(){
if(!canWrite())return;
bulk=[newRow(),newRow(),newRow()];bulkPay='pending';
$('#bulkBody').innerHTML=`<div class="dlg-head"><h2>Bulk entry</h2><button class="xbtn" data-bclose aria-label="Close">\u2715</button></div>
<p class="sub-line">Add every participant with their own details. Rows with no name are skipped.</p>
<div class="lbl">Group check-in time (applies to everyone unless a participant has their own time)</div>
<div class="two"><label class="field"><span>Goes in at</span><input id="bStart" type="datetime-local"></label>
<div class="field"><span>Quick change</span><div class="acts"><button type="button" class="mini" data-bst="0">Now</button><button type="button" class="mini" data-bst="5">+5 min</button><button type="button" class="mini" data-bst="10">+10 min</button><button type="button" class="mini" data-bst="15">+15 min</button></div></div></div>
<div id="bulkRows"></div>
<div class="acts" style="margin:6px 0 14px"><button class="btn ghost" data-badd="1">+ Add row</button><button class="btn ghost" data-badd="5">+ Add 5 rows</button><button class="btn ghost" data-bcopy="1">Copy last row</button></div>
<label class="check" id="bIdWrap" hidden><input type="checkbox" id="bIdSeen"><span>I have checked the ID cards of everyone using an offer</span></label>
<div class="lbl" style="color:var(--yellow-ink)">Payment received for the whole group (one choice for everyone)</div>
<div class="chips"><button type="button" class="chip" data-bpay="pending">Pending</button><button type="button" class="chip" data-bpay="cash">Paid by Cash</button><button type="button" class="chip" data-bpay="upi">Paid by UPI</button><button type="button" class="chip" data-bpay="part">Part payment</button></div>
<div class="two" id="bPartWrap" hidden><label class="field"><span>Cash amount received (whole group)</span><input id="bpCash" type="number" min="0" step="1" inputmode="decimal"></label>
<label class="field"><span>UPI amount received (whole group)</span><input id="bpUpi" type="number" min="0" step="1" inputmode="decimal"></label></div>
<div class="bill" id="bulkTot"></div>
<div class="dlg-actions"><button class="btn ghost" data-bclose>Cancel</button><button class="btn primary big" id="bulkGo">Start all timers</button></div>`;
bdlg.showModal();renderBulk();
bulkStartTouched=false;$('#bStart').value=toLocalInput(Date.now());
clearInterval(bulkClock);bulkClock=setInterval(()=>{if(!bulkStartTouched&&bdlg.open&&$('#bStart'))$('#bStart').value=toLocalInput(Date.now())},15000);
}
bdlg.addEventListener('close',()=>{clearInterval(bulkClock)});
bdlg.addEventListener('click',e=>{
if(e.target===bdlg||e.target.closest('[data-bclose]')){bdlg.close();return}
const bst=e.target.closest('[data-bst]');
if(bst){const n=Number(bst.dataset.bst);$('#bStart').value=toLocalInput(Date.now()+n*60000);bulkStartTouched=n>0;return}
const del=e.target.closest('[data-bdel]');
if(del){bulk.splice(Number(del.dataset.bdel),1);if(!bulk.length)bulk.push(newRow());renderBulk();return}
const add=e.target.closest('[data-badd]');
if(add){for(let k=0;k<Number(add.dataset.badd);k++)bulk.push(newRow(bulk[bulk.length-1]));renderBulk();return}
if(e.target.closest('[data-bcopy]')){const l=bulk[bulk.length-1];bulk.push(Object.assign({},l,{name:'',phone:'',remark:'',wa:'no'}));renderBulk();return}
const bp=e.target.closest('[data-bpay]');
if(bp){bulkPay=bp.dataset.bpay;updateBulkTotals();return}
if(e.target.id==='bulkGo')submitBulk();
});
bdlg.addEventListener('input',e=>{
if(e.target.id==='bStart'){bulkStartTouched=true;return}
if(e.target.id==='bpCash'||e.target.id==='bpUpi'){updateBulkTotals();return}
const row=e.target.closest('.brow'),f=e.target.dataset&&e.target.dataset.f;if(!row||!f)return;
const i=Number(row.dataset.i);bulk[i][f]=e.target.value;
updateRow(i);updateBulkTotals();
});
function submitBulk(){
const rows=bulk.map((r,i)=>({r,i})).filter(x=>x.r.name.trim());
if(!rows.length){toast('Enter at least one participant name.',true);return}
for(const x of rows){const c=rowCalc(x.r);if(!c.min||c.min<5){toast('Participant '+(x.i+1)+': enter at least 5 minutes.',true);return}}
const now=Date.now(),t0=nextTicket(0);
let gStart=now;
if(bulkStartTouched){gStart=new Date($('#bStart').value).getTime();if(!gStart){toast('Enter a valid group check-in time.',true);return}}
const starts=[];
for(const x of rows){
const t=x.r.start?new Date(x.r.start).getTime():gStart;
if(!t){toast('Participant '+(x.i+1)+': enter a valid check-in time.',true);return}
if(Math.abs(t-now)>24*3600000){toast('Participant '+(x.i+1)+': the check-in time must be within 24 hours of now.',true);return}
starts.push(t);
}
for(const x of rows){
const c=rowCalc(x.r);
if(c.off&&!c.orr.ok){toast('Participant '+(x.i+1)+': '+c.off.name+' is not valid for this check-in: '+c.orr.why,true);return}
if(x.r.wa==='yes'&&!x.r.phone.trim()){toast('Participant '+(x.i+1)+': enter the phone number for the WhatsApp reminder.',true);return}
}
for(const x of rows){
const c=rowCalc(x.r);
if(c.off&&c.off.needId&&!$('#bIdSeen').checked){toast('Tick "I have checked the ID cards" to give the '+c.off.name+'.',true);return}
}
const totals=rows.map(x=>rowCalc(x.r).b.total),allTotal=sum(totals.map(t=>({t})),o=>o.t);
let alloc=null;
if(bulkPay==='part'){
let C=num($('#bpCash').value),U=num($('#bpUpi').value);
if(C+U<=0){toast('Enter the cash or UPI amount received, or choose Pending.',true);return}
if(C+U>allTotal+0.001){toast('The amount received is more than the total bill.',true);return}
alloc=totals.map(t=>{const c=r2(Math.min(t,C));C=r2(C-c);const u=r2(Math.min(t-c,U));U=r2(U-u);return {c,u}});
}
rows.forEach((x,n)=>{
const c=rowCalc(x.r),r=x.r;
commitGuest({area:r.area,name:r.name.trim(),phone:r.phone.trim(),players:1,ctype:r.ctype,card:r.card,bday:r.bday==='yes',
socks:r.socks,remark:r.remark.trim(),min:c.min,discType:c.dc.t,discVal:c.dc.v,offer:c.off?c.off.name:undefined,wa:r.wa==='yes',paid:bulkPay==='cash'||bulkPay==='upi',payMethod:bulkPay==='upi'?'upi':'cash',
cashAmt:alloc?alloc[n].c:undefined,upiAmt:alloc?alloc[n].u:undefined},t0+n,starts[n]);
});
bdlg.close();toast(rows.length+' participant'+(rows.length>1?'s':'')+' checked in.');
if(tab!=='dash'&&tab!=='over')switchTab('dash');
}
$('#bulkBtn').addEventListener('click',openBulk);
function records(){
const st=FS[tab],need=REC_TABS[tab];
return sessions.filter(s=>{
if(need&&s.status!==need)return false;
return match(s,st,{skipStatus:!!need});
}).sort((a,b)=>b.startAt-a.startAt);
}
function renderRecords(){
setTimeout(updateSelBar,0);
$('#recTitle').textContent=TITLES[tab]||'Customers';
const rows=records(),now=Date.now(),adm=isAdmin(),cols=adm?18:me?15:12;
$('#rBody').innerHTML=rows.length?rows.map(s=>{
const extra=sum(s.extensions,x=>x.min);let tag,out;
if(s.status==='active'){const o=endOf(s)<=now;tag=`<span class="tag ${o?'up':s.pausedAt?'nw':'play'}">${o?'Time\u2019s up':s.pausedAt?'Paused':'Playing'}</span>`;out='Playing'}
else if(s.status==='completed'){tag='<span class="tag done">Completed</span>';out=clockStr(s.endedAt||s.startAt)}
else{tag='<span class="tag cancel">Cancelled</span>';out=clockStr(s.cancelledAt||s.startAt)}
const i=esc(s.id),canc=s.status==='cancelled';
const acts=s.status==='active'?
`<button class="mini go" data-r="out" data-id="${i}" data-write>Mark out</button><button class="mini" data-r="more" data-id="${i}" data-write>Add time</button><button class="mini" data-r="edit" data-id="${i}" data-write>Edit</button><button class="mini" data-r="pay" data-id="${i}" data-write>Payment</button><button class="mini bad" data-r="cancel" data-id="${i}" data-write>Cancel</button>`:
`${s.status==='completed'?`<button class="mini go" data-r="undo" data-id="${i}" data-write>Undo check-out</button>`:''}<button class="mini" data-r="edit" data-id="${i}" data-write>Edit</button>${canc?'':`<button class="mini" data-r="pay" data-id="${i}" data-write>Payment</button>`}<button class="mini bad adm" data-r="del" data-id="${i}" data-write>Delete</button>`;
const sub=[];if(phoneOf(s))sub.push(esc(phoneOf(s)));if(s.remark)sub.push('\u201C'+esc(s.remark)+'\u201D');if(s.cancelReason)sub.push('Reason: '+esc(s.cancelReason));
const cls=canc?'strike':'',pi=payInfo(s);
return `<tr>${me?`<td class="stf"><input type="checkbox" class="selrow" data-sid="${i}"${selIds.has(s.id)?' checked':''} aria-label="Select ${esc(s.name)}"></td>`:''}<td>${esc(ticketStr(s.ticket))}<span class="sub">${esc(dateStr(s.startAt))}</span></td>
<td class="name"><b>${esc(s.name)}</b>${sub.map(x=>`<span class="sub">${x}</span>`).join('')}</td>
<td><span class="dot${s.area==='softplay'?' soft':''}"></span>${esc(AREAS[s.area].label)}</td>
<td class="num">${s.players}</td>
<td><span class="tag ${s.ctype==='new'?'nw':'ex'}">${s.ctype==='new'?'New':'Existing'}</span></td>
<td>${esc(s.card)}</td><td>${esc(s.socks)}</td><td>${s.bday?'<span class="tag bd">Free play</span>':'No'}</td>
<td class="num">${esc(fmtMin(s.durationMin))}${extra?`<span class="sub">incl. +${esc(fmtMin(extra))}</span>`:''}${s.editedBy?`<span class="sub">edited</span>`:''}</td>
<td>${esc(clockStr(s.startAt))} \u2192 ${esc(out)}</td>
<td class="num adm"><span class="${cls}">${esc(money(dueOf(s)))}</span>${discOf(s)?`<span class="sub">\u2212${esc(money(discOf(s)))} off</span>`:''}</td>
<td class="adm">${canc?'-':esc(methodOf(s)||'-')}</td>
<td class="num stf">${pi&&!canc?esc(money(pi.due)):'-'}</td>
<td class="stf">${pi&&!canc?`<span class="tag pay-${pi.status}">${STATUS_LABEL[pi.status]}</span>`:'-'}</td>
<td>${tag}</td>
<td class="adm">${esc(s.by||'-')}${s.outBy?`<span class="sub">out: ${esc(s.outBy)}</span>`:''}</td>
<td><div class="acts">${acts}</div></td></tr>`;
}).join(''):`<tr><td colspan="${cols}" style="text-align:center;color:var(--muted);padding:30px">${loaded?'No customers found for these filters.':'Loading...'}</td></tr>`;
const live=rows.filter(s=>s.status!=='cancelled');
let line=rows.length+(rows.length===1?' customer':' customers')+' \u00B7 '+sum(rows,s=>s.players)+' players';
if(adm){line+=` \u00B7 Bill total ${money(sum(live,dueOf))} \u00B7 Received ${money(sum(live,paidOf))} \u00B7 Amount due ${money(sum(live,owedOf))} (cancelled entries not counted)`}
else if(me){line+=` \u00B7 Amount still to collect ${money(sum(live,s=>{const p=payInfo(s);return p?p.due:0}))}`}
$('#rCount').textContent=line;
}
$('#rBody').addEventListener('click',e=>{
const b=e.target.closest('[data-r]');if(!b||!me)return;const id=b.dataset.id,a=b.dataset.r;
if(a==='undo')openUndo(id);else if(a==='out')openOut(id);else if(a==='more')openExtend(id);else if(a==='edit')openEdit(id);else if(a==='cancel')openCancel(id);else if(a==='pay')openPayment(id);else openDelete(id);
});
const csvCell=v=>{v=String(v==null?'':v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
function exportCsv(filename,head,body){
const text='\uFEFF'+[head.map(csvCell).join(',')].concat(body.map(r=>r.map(csvCell).join(','))).join('\r\n');
const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(url),2000);toast('CSV downloaded.');
}
$('#csvBtn').addEventListener('click',()=>{
const rows=records();if(!rows.length){toast('Nothing to export for these filters.',true);return}
const head=['Ticket','Date','Customer'].concat(me?['Phone']:[],['Area','Players','Customer type','Card','Socks','Birthday free play','Booked (min)','Extra (min)','Status','In','Out','Cancel reason','Remark']);
if(isAdmin())head.push('Bill amount','Discount','Amount due','Payment','Paid by','Entered by');else if(me)head.push('Amount due','Payment');
exportCsv('ufh-'+tab+'-'+new Date().toISOString().slice(0,10)+'.csv',head,rows.map(s=>{
const extra=sum(s.extensions,x=>x.min),out=s.endedAt||s.cancelledAt;
const r=[ticketStr(s.ticket),new Date(s.startAt).toLocaleDateString(),s.name].concat(me?[phoneOf(s)]:[],[AREAS[s.area].label,s.players,s.ctype,s.card,s.socks,s.bday?'Yes':'No',s.durationMin-extra,extra,s.status,clockStr(s.startAt),out?clockStr(out):'',s.cancelReason,s.remark]);
const c=s.status==='cancelled',pi=payInfo(s);
if(isAdmin())r.push(c?0:dueOf(s),discOf(s),c?0:owedOf(s),c||!pi?'':STATUS_LABEL[pi.status],c?'':methodOf(s),s.by||'');
else if(me)r.push(c||!pi?'':pi.due,c||!pi?'':STATUS_LABEL[pi.status]);
return r;
}));
});
function custRows(){
const q=$('#cSearch').value.trim().toLowerCase(),cd=$('#cCard').value,so=$('#cSort').value,all=customers();
const list=Object.keys(all).map(k=>all[k]).filter(c=>(cd==='all'||c.card===cd)&&(!q||(c.name+' '+c.phone).toLowerCase().indexOf(q)>-1));
const by={last:(a,b)=>b.last-a.last,visits:(a,b)=>b.visits-a.visits,spent:(a,b)=>b.spent-a.spent,name:(a,b)=>a.name.localeCompare(b.name)};
return list.sort(by[so]);
}
function renderCustomers(){
if(!isAdmin())return;
const rows=custRows();
$('#cBody').innerHTML=rows.length?rows.map(c=>`<tr><td class="name"><b>${esc(c.name)}</b></td><td>${esc(c.phone||'-')}</td><td>${esc(c.card)}</td><td class="num">${c.visits}</td><td class="num">${c.players}</td><td class="num">${c.bdays}</td><td>${esc(dateStr(c.first))}</td><td>${esc(dateStr(c.last))}</td><td class="num">${esc(money(c.spent))}</td></tr>`).join(''):'<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:30px">No customers yet.</td></tr>';
$('#cCount').textContent=rows.length+' customers \u00B7 '+sum(rows,c=>c.visits)+' visits in the loaded data (cancelled entries not counted)';
}
$('#cGo').addEventListener('click',renderCustomers);
$('#cSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();renderCustomers()}});
$('#cCsv').addEventListener('click',()=>{
const rows=custRows();if(!rows.length){toast('No customers to export.',true);return}
exportCsv('ufh-customers-'+new Date().toISOString().slice(0,10)+'.csv',['Customer','Phone','Card','Visits','Players','Birthday free plays','First visit','Last visit','Total received'],
rows.map(c=>[c.name,c.phone,c.card,c.visits,c.players,c.bdays,new Date(c.first).toLocaleDateString(),new Date(c.last).toLocaleDateString(),c.spent]));
});
function bars(el,items,fmt){
const max=Math.max.apply(null,items.map(i=>i.v).concat([1]));
el.innerHTML=items.map(i=>`<div class="col"><i>${i.v?esc(fmt?fmt(i.v):i.v):''}</i><span class="stack" style="height:${i.v/max*78}%"><span class="fill" style="height:100%"></span></span><em>${esc(i.l)}</em></div>`).join('');
}
function barsStacked(el,items){
const max=Math.max.apply(null,items.map(i=>i.a+i.b).concat([1]));
el.innerHTML=items.map(i=>{
const t=i.a+i.b,h=t/max*78;
return `<div class="col"><i>${t||''}</i><span class="stack" style="height:${h}%"><span class="fill" style="height:${t?i.a/t*100:0}%"></span><span class="fill b" style="height:${t?i.b/t*100:0}%"></span></span><em>${esc(i.l)}</em></div>`;
}).join('');
}
function lines(el,entries,fmt){
const max=Math.max.apply(null,entries.map(e=>Math.abs(e[1])).concat([1]));
el.innerHTML=entries.length?entries.map(e=>`<div class="line"><span>${esc(e[0])}</span><div class="b"><span style="width:${Math.abs(e[1])/max*100}%"></span></div><b>${esc(fmt?fmt(e[1]):e[1])}</b></div>`).join(''):'<p class="hint" style="margin:0">No data for these filters yet.</p>';
}
function renderStats(){
if(!isAdmin())return;
const st=FS.stats,all=sessions.filter(s=>match(s,st,{skipStatus:true}));
const rows=all.filter(s=>s.status!=='cancelled'),canc=all.filter(s=>s.status==='cancelled');
const paid=sum(rows,paidOf),due=sum(rows,dueOf),owed=sum(rows,owedOf),disc=sum(rows,discOf),cashT=sum(rows,cashOf),upiT=sum(rows,upiOf),cardT=sum(rows,cardOf),unk=Math.max(0,paid-cashT-upiT-cardT);
const done=rows.filter(s=>s.status==='completed'&&s.endedAt);
const avg=done.length?sum(done,s=>(s.endedAt-s.startAt)/60000)/done.length:0;
const extRev=sum(rows,s=>bl(s).extTotal||0);
$('#statCards').innerHTML=[[money(paid),'total received (paid)'],[money(cashT),'received in cash'],[money(upiT),'received by UPI'],[money(due),'total bill amount'],[money(owed),'amount due (pending)'],[money(disc),'discounts given'],[rows.length,'check-ins'],[sum(rows,s=>s.players),'players'],
[money(rows.length?paid/rows.length:0),'average received per check-in'],[avg?fmtMin(avg):'-','average time played'],[rows.filter(s=>s.bday).length,'birthday free plays'],[canc.length,'cancelled (not counted)']]
.map(c=>`<div class="stat"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('');
$('#areaPanels').innerHTML=AREA_KEYS.map(a=>{
const r=rows.filter(s=>s.area===a),d=r.filter(s=>s.status==='completed'&&s.endedAt);
const av=d.length?sum(d,s=>(s.endedAt-s.startAt)/60000)/d.length:0;
return `<div class="panel areaPanel" style="--ac:${a==='trampoline'?'var(--cyan)':'var(--violet)'}"><h2>${esc(AREAS[a].label)}</h2><div class="kv">
<div><b>${r.length}</b><span>check-ins</span></div><div><b>${sum(r,s=>s.players)}</b><span>players</span></div>
<div><b>${esc(money(sum(r,paidOf)))}</b><span>received</span></div><div><b>${esc(av?fmtMin(av):'-')}</b><span>average time played</span></div></div></div>`;
}).join('');
const days={};rows.forEach(s=>{const d=startOfDay(s.startAt);(days[d]=days[d]||{rev:0,n:0,e:0}).rev+=paidOf(s);if(s.ctype==='new')days[d].n++;else days[d].e++});
const dk=Object.keys(days).map(Number).sort((a,b)=>a-b).slice(-14);
if(dk.length){
bars($('#dayChart'),dk.map(d=>({l:dateStr(d),v:days[d].rev})),v=>settings.currency+Math.round(v));
barsStacked($('#newExChart'),dk.map(d=>({l:dateStr(d),a:days[d].n,b:days[d].e})));
}else{$('#dayChart').innerHTML=$('#newExChart').innerHTML='<p class="hint" style="margin:0">No data for these filters yet.</p>'}
const hrs={};rows.forEach(s=>{const h=new Date(s.startAt).getHours();hrs[h]=(hrs[h]||0)+s.players});
const keys=Object.keys(hrs).map(Number),lo=Math.min.apply(null,keys.concat([10])),hi=Math.max.apply(null,keys.concat([21])),it=[];
for(let h=lo;h<=hi;h++)it.push({l:(h%12||12)+(h<12?'a':'p'),v:hrs[h]||0});
bars($('#hourChart'),it);
const playRev=sum(rows,s=>bl(s).play||0),sockRev=sum(rows,s=>bl(s).socks||0),cardRev=sum(rows,s=>bl(s).card||0);
const adj=sum(rows,s=>bl(s).adjust||0);
lines($('#revLines'),[['Play fees',playRev],['Socks',sockRev],['Card sales',cardRev],['Extra time',extRev],['Discounts',-disc],['Adjustments',adj]].filter(e=>e[1]!==0),v=>money(v));
lines($('#payLines'),[['Cash received',cashT],['UPI received',upiT],['Card (older entries)',cardT],['Method not recorded',unk],['Pending (due)',owed]].filter(e=>e[1]>0),v=>money(v));
lines($('#cardLines'),CARDS.map(c=>[c,rows.filter(s=>s.card===c).length]).filter(e=>e[1]>0));
lines($('#sockLines'),SOCKS.map(k=>[k,sum(rows.filter(s=>s.socks===k),s=>s.players)]).filter(e=>e[1]>0));
const dl=s=>{const b=bl(s);return b.discType==='amt'?'Custom '+money(b.discVal):b.discType==='pct'?b.discVal+'% off':'No discount'};
const dmap={};rows.forEach(s=>{const k=dl(s);dmap[k]=(dmap[k]||0)+1});
lines($('#discLines'),Object.keys(dmap).map(k=>[k,dmap[k]]));
const tmap={};rows.forEach(s=>{const b=s.baseMin||s.durationMin;const k=b===30?'30 min':b===60?'1 hour':b===120?'2 hours':'Custom';tmap[k]=(tmap[k]||0)+1});
lines($('#timeLines'),Object.keys(tmap).map(k=>[k,tmap[k]]));
lines($('#typeLines'),[['New',rows.filter(s=>s.ctype==='new').length],['Existing',rows.filter(s=>s.ctype==='existing').length]].filter(e=>e[1]>0));
}
function renderTeam(){
if(!isAdmin())return;
const list=staffList.slice().sort((a,b)=>String(a.name||a.email).localeCompare(String(b.name||b.email)));
$('#tmBody').innerHTML=list.length?list.map(u=>{
const self=u.email===me.email,own=isOwnerEmail(u.email);
const e=esc(u.email);
return `<tr><td class="name"><b>${esc(u.name||'-')}</b>${self?'<span class="sub">this is you</span>':''}</td><td>${e}</td>
<td><select data-role="${e}"${self||own?' disabled':''}><option value="staff"${u.role!=='admin'?' selected':''}>Staff</option><option value="admin"${u.role==='admin'?' selected':''}>Admin</option></select></td>
<td>${u.active===false?'<span class="tag cancel">Disabled</span>':'<span class="tag done">Active</span>'}</td>
<td><div class="acts">${self||own?'':`<button class="mini ${u.active===false?'go':'bad'}" data-tg="${e}">${u.active===false?'Enable':'Disable'}</button>`}<button class="mini" data-rs="${e}">Send reset email</button></div></td></tr>`;
}).join(''):'<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:26px">No staff yet.</td></tr>';
}
$('#tmAdd').addEventListener('click',async()=>{
if(!isAdmin())return;
const name=$('#tmName').value.trim(),email=$('#tmEmail').value.trim().toLowerCase(),pw=$('#tmPass').value,role=$('#tmRole').value;
if(!name){toast('Enter the name.',true);return}
if(!/^\S+@\S+\.\S+$/.test(email)){toast('Enter a valid email.',true);return}
if(pw.length<6){toast('The password needs at least 6 characters.',true);return}
$('#tmAdd').disabled=true;
try{
let made=true,needs=false;
try{const r=await B.createAuthUser(email,pw);needs=!!(r&&r.needsConfirm)}catch(e){if(e&&e.code==='auth/email-already-in-use')made=false;else throw e}
await B.saveStaff(email,{name,email,role,active:true,createdAt:Date.now()});
$('#tmName').value=$('#tmEmail').value=$('#tmPass').value='';
toast(needs?name+' added. Supabase has emailed them a link to confirm their email before their first sign-in. (To skip this, switch off \u201CConfirm email\u201D in Supabase under Authentication, Sign In / Providers, Email.)':made?name+' added. Give them the email and password.':name+' already had a login, so access was added. Use "Send reset email" if they forgot the password.');
}catch(e){
const c=e&&e.code||'';
toast(c==='auth/weak-password'?'That password is too weak.':/email_provider_disabled|signup_disabled/.test(c)?'Email sign-ups are switched off in Supabase.':'Could not add this person'+(c?' ('+c+')':'')+'.',true);
}
$('#tmAdd').disabled=false;
});
$('#tmBody').addEventListener('click',async e=>{
const tg=e.target.closest('[data-tg]'),rs=e.target.closest('[data-rs]');
if(tg){const u=staffList.find(x=>x.email===tg.dataset.tg);if(!u)return;
try{await B.saveStaff(u.email,{active:u.active===false});toast(u.active===false?'Access enabled.':'Access switched off.')}catch(er){writeErr(er)}}
if(rs){try{await B.resetPassword(rs.dataset.rs);toast('Reset email sent (if the account exists).')}catch(er){toast('Could not send the reset email.',true)}}
});
$('#tmBody').addEventListener('change',async e=>{
const em=e.target.dataset&&e.target.dataset.role;if(!em)return;
try{await B.saveStaff(em,{role:e.target.value});toast('Role updated.')}catch(er){writeErr(er)}
});
function renderSettings(){
if(!isAdmin())return;
$('#sName').value=settings.name;$('#sCur').value=settings.currency;
$('#sockS').value=settings.sockPrices.S;$('#sockM').value=settings.sockPrices.M;$('#sockL').value=settings.sockPrices.L;
$('#cardBasic').value=settings.cardPrices.Basic;$('#cardPremium').value=settings.cardPrices.Premium;
$('#sRemind').value=settings.remindEvery;$('#sWarn').value=settings.warnMin;
$('#sEffective').value=toLocalInput(Date.now());
$('#sAddr').value=settings.bizAddress;$('#sPhone').value=settings.bizPhone;$('#sGst').value=settings.bizGst;$('#sWaText').value=settings.waText;
offerEdit=JSON.parse(JSON.stringify(getOffers()));draftEdit=JSON.parse(JSON.stringify(getDrafts()));
renderOfferEditor();renderDraftEditor();
renderPriceHistory();
$('#priceTables').innerHTML=AREA_KEYS.map(a=>{
const p=settings.play[a];
const row=c=>`<tr data-row="${a}:${c}"${c==='Premium'&&p.same?' hidden':''}><td><b>${c}</b></td>${DURS.map(d=>`<td><input type="number" min="0" step="1" data-a="${a}" data-c="${c}" data-m="${d.min}" value="${p[c][d.min]}"></td>`).join('')}</tr>`;
return `<div class="field"><span class="lbl" style="color:var(--ink);font-family:var(--display);font-size:18px">${esc(AREAS[a].label)} play prices (per player)</span>
<label class="check"><input type="checkbox" data-same="${a}"${p.same?' checked':''}><span>Same price for Basic and Premium card</span></label>
<div class="scroll"><table class="prices"><thead><tr><th>Card</th>${DURS.map(d=>`<th>${d.label}</th>`).join('')}</tr></thead><tbody>${row('Basic')}${row('Premium')}</tbody></table></div></div>`;
}).join('');
}
let offerEdit=[],draftEdit=[];
function renderOfferEditor(){
const el=$('#offerEditor');if(!el)return;
el.innerHTML=offerEdit.length?offerEdit.map((o,i)=>`<div class="offercard" data-i="${i}">
<div class="oc-h"><b>${esc(o.name||'New offer')}</b><label class="check"><input type="checkbox" data-of="active"${o.active!==false?' checked':''}><span>Active</span></label><button class="mini bad" data-ofdel="${i}" type="button">Remove</button></div>
<div class="two"><label class="field"><span>Offer name</span><input data-of="name" maxlength="40" value="${esc(o.name)}"></label><label class="field"><span>Discount on play time (%)</span><input data-of="pct" type="number" min="0" max="100" step="1" value="${esc(o.pct)}"></label></div>
<div class="lbl">Days</div><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button type="button" class="chip" data-ofday="${d}" aria-pressed="${(o.days||[]).includes(d)}">${DAYN[d]}</button>`).join('')}</div>
<div class="two"><label class="field"><span>From</span><input data-of="from" type="time" value="${esc(o.from)}"></label><label class="field"><span>To</span><input data-of="to" type="time" value="${esc(o.to)}"></label></div>
<div class="lbl">Time lengths it applies to</div><div class="chips">${[30,60,120].map(m=>`<button type="button" class="chip" data-ofdur="${m}" aria-pressed="${(o.durations||[]).includes(m)}">${fmtMin(m)}</button>`).join('')}</div>
<div class="lbl">Play areas</div><div class="chips">${AREA_KEYS.map(a=>`<button type="button" class="chip" data-ofarea="${a}" aria-pressed="${(o.areas||[]).includes(a)}">${esc(AREAS[a].label)}</button>`).join('')}</div>
<label class="check"><input type="checkbox" data-of="needId"${o.needId?' checked':''}><span>ID card must be shown (staff tick it at check-in)</span></label>
<p class="hint" data-ofhint style="margin:8px 0 0">${esc(offerText(o))}</p></div>`).join(''):'<p class="hint" style="margin:0">No offers yet. Press + Add offer.</p>';
}
function offerFromEl(t){const c=t.closest('.offercard');return c?{c,i:Number(c.dataset.i),o:offerEdit[Number(c.dataset.i)]}:null}
$('#offerEditor').addEventListener('input',e=>{
const r=offerFromEl(e.target),f=e.target.dataset&&e.target.dataset.of;if(!r||!f||!r.o)return;
if(e.target.type==='checkbox')return;
r.o[f]=f==='pct'?num(e.target.value):e.target.value;
$('[data-ofhint]',r.c).textContent=offerText(r.o);
if(f==='name')$('.oc-h b',r.c).textContent=r.o.name||'New offer';
});
$('#offerEditor').addEventListener('change',e=>{
const r=offerFromEl(e.target),f=e.target.dataset&&e.target.dataset.of;if(!r||!f||!r.o||e.target.type!=='checkbox')return;
r.o[f]=e.target.checked;$('[data-ofhint]',r.c).textContent=offerText(r.o);
});
$('#offerEditor').addEventListener('click',e=>{
const del=e.target.closest('[data-ofdel]');
if(del){offerEdit.splice(Number(del.dataset.ofdel),1);renderOfferEditor();return}
const r=offerFromEl(e.target);if(!r||!r.o)return;
const tog=(arr,v)=>{const a=(arr||[]).slice(),k=a.indexOf(v);if(k>=0)a.splice(k,1);else a.push(v);return a};
const d=e.target.closest('[data-ofday]'),m=e.target.closest('[data-ofdur]'),a=e.target.closest('[data-ofarea]');
if(d)r.o.days=tog(r.o.days,Number(d.dataset.ofday));else if(m)r.o.durations=tog(r.o.durations,Number(m.dataset.ofdur));else if(a)r.o.areas=tog(r.o.areas,a.dataset.ofarea);else return;
const sc=window.scrollY;renderOfferEditor();window.scrollTo(0,sc);
});
$('#offerAdd').addEventListener('click',()=>{offerEdit.push({id:'o'+Date.now(),name:'New offer',pct:10,days:[1,2,3,4,5],from:'10:00',to:'18:00',durations:[60,120],areas:AREA_KEYS.slice(),needId:false,active:true});renderOfferEditor()});
$('#offerSave').addEventListener('click',()=>{
if(!isAdmin())return;
for(const o of offerEdit){
if(!String(o.name||'').trim()){toast('Give every offer a name.',true);return}
if(!(Number(o.pct)>=0&&Number(o.pct)<=100)){toast('The discount for "'+o.name+'" must be between 0 and 100.',true);return}
if(!(o.days||[]).length){toast('Choose at least one day for "'+o.name+'".',true);return}
if(!o.from||!o.to||o.from>=o.to){toast('"'+o.name+'": the From time must be earlier than the To time.',true);return}
if(!(o.durations||[]).length){toast('Choose at least one time length for "'+o.name+'".',true);return}
if(!(o.areas||[]).length){toast('Choose at least one play area for "'+o.name+'".',true);return}
}
const list=offerEdit.map(o=>({id:o.id,name:String(o.name).trim(),pct:Math.round(Number(o.pct)*100)/100,days:o.days.slice().sort((x,y)=>x-y),from:o.from,to:o.to,durations:o.durations.slice().sort((x,y)=>x-y),areas:o.areas.slice(),needId:!!o.needId,active:o.active!==false}));
B.saveOffers(list).then(()=>toast('Offers saved.')).catch(writeErr);
});
function renderDraftEditor(){
const el=$('#draftEditor');if(!el)return;
const sel=(f,list,cur,fmt)=>`<select data-df="${f}">${list.map(v=>`<option value="${esc(v)}"${String(cur)===String(v)?' selected':''}>${esc(fmt?fmt(v):v)}</option>`).join('')}</select>`;
el.innerHTML=draftEdit.length?draftEdit.map((d,i)=>`<div class="draftrow" data-i="${i}">
<label class="field"><span>Play area</span>${sel('area',AREA_KEYS,d.area,v=>AREAS[v].label)}</label>
<label class="field"><span>Time</span>${sel('min',[30,60,120],d.min,v=>fmtMin(Number(v)))}</label>
<label class="field"><span>Socks</span>${sel('socks',SOCKS,d.socks)}</label>
<label class="field"><span>Card</span>${sel('card',CARDS,d.card)}</label>
<label class="field"><span>Customer</span>${sel('ctype',['new','existing'],d.ctype,v=>v==='new'?'New':'Existing')}</label>
<button class="mini bad" data-dfdel="${i}" type="button">Remove</button></div>`).join(''):'<p class="hint" style="margin:0">No shortcuts yet. Press + Add shortcut.</p>';
}
$('#draftEditor').addEventListener('change',e=>{
const row=e.target.closest('.draftrow'),f=e.target.dataset&&e.target.dataset.df;if(!row||!f)return;
const d=draftEdit[Number(row.dataset.i)];d[f]=f==='min'?Number(e.target.value):e.target.value;
});
$('#draftEditor').addEventListener('click',e=>{const x=e.target.closest('[data-dfdel]');if(x){draftEdit.splice(Number(x.dataset.dfdel),1);renderDraftEditor()}});
$('#draftAdd').addEventListener('click',()=>{if(draftEdit.length>=8){toast('Up to 8 shortcuts.',true);return}draftEdit.push({area:AREA_KEYS[0],min:60,socks:'M',card:'Basic',ctype:'new'});renderDraftEditor()});
$('#draftSave').addEventListener('click',()=>{if(!isAdmin())return;B.saveDrafts(draftEdit.map(d=>({area:d.area,min:Number(d.min),socks:d.socks,card:d.card,ctype:d.ctype}))).then(()=>toast('Shortcuts saved.')).catch(writeErr)});
$('#bizSave').addEventListener('click',()=>{
if(!isAdmin())return;
const pub={name:settings.name,currency:settings.currency,remindEvery:settings.remindEvery,warnMin:settings.warnMin,bizAddress:$('#sAddr').value.trim()||DEFAULTS.bizAddress,bizPhone:$('#sPhone').value.trim(),bizGst:$('#sGst').value.trim(),waText:$('#sWaText').value.trim()||DEFAULTS.waText};
Object.assign(settings,{bizAddress:pub.bizAddress,bizPhone:pub.bizPhone,bizGst:pub.bizGst,waText:pub.waText});
B.saveSettings(pub).then(()=>toast('Business details saved.')).catch(writeErr);
});
const selIds=new Set();
function updateSelBar(){
[...selIds].forEach(id=>{if(!getS(id))selIds.delete(id)});
const bar=$('#selBar');if(!bar)return;
bar.hidden=!(me&&selIds.size>0);
$('#selCount').textContent=selIds.size+' selected';
const all=$('#selAll'),boxes=$$('#rBody .selrow');
if(all){all.checked=boxes.length>0&&boxes.every(b=>b.checked);all.indeterminate=boxes.some(b=>b.checked)&&!all.checked}
}
$('#rBody').addEventListener('change',e=>{
const c=e.target.closest('.selrow');if(!c)return;
if(c.checked)selIds.add(c.dataset.sid);else selIds.delete(c.dataset.sid);
updateSelBar();
});
$('#selAll').addEventListener('change',e=>{
$$('#rBody .selrow').forEach(b=>{b.checked=e.target.checked;if(b.checked)selIds.add(b.dataset.sid);else selIds.delete(b.dataset.sid)});
updateSelBar();
});
$('#selClear').addEventListener('click',()=>{selIds.clear();$$('#rBody .selrow').forEach(b=>{b.checked=false});updateSelBar()});
const selSessions=()=>[...selIds].map(getS).filter(Boolean).sort((a,b)=>a.startAt-b.startAt||(a.ticket||0)-(b.ticket||0));
function printHtml(html,title){
const pa=$('#printArea'),old=document.title;
pa.innerHTML=html;document.body.classList.add('printing');
if(title)document.title=title;
const done=()=>{document.body.classList.remove('printing');document.title=old;pa.innerHTML='';window.removeEventListener('afterprint',done)};
window.addEventListener('afterprint',done);
setTimeout(()=>window.print(),60);
}
const ymd=ts=>{const d=new Date(ts);return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')};
const invNo=s=>'INV-'+ymd(s.startAt)+'-'+String(s.ticket||0).padStart(3,'0');
function invoiceHTML(s){
const b=bl(s),st=settings,play=b.play||0,ext=b.extTotal||0,adj=b.adjust||0,disc=b.discount||0;
const total=dueOf(s),paid=paidOf(s),due=Math.max(0,total-paid);
const lines=[['Play time \u2014 '+AREAS[s.area].label+', '+fmtMin(s.baseMin||s.durationMin)+(s.players>1?' ('+s.players+' players)':''),money(play)]];
if(ext)lines.push(['Extra time',money(ext)]);
if(b.socks)lines.push(['Socks (size '+s.socks+')',money(b.socks)]);
if(b.card)lines.push([s.card+' card (new customer)',money(b.card)]);
if(disc)lines.push(['Discount on play time'+(b.offer?' \u2014 '+b.offer:(b.discType==='pct'?' ('+b.discVal+'%)':'')),'\u2212'+money(disc)]);
if(adj)lines.push(['Adjustment',money(adj)]);
const method=paid>0?(b.wallet>0&&cashOf(s)+upiOf(s)===0?'Prepaid card':upiOf(s)>0&&cashOf(s)>0?'Cash + UPI':upiOf(s)>0?'UPI':'Cash'):'';
return `<section class="inv"><div class="ih"><div><img src="${LOGO}" alt=""><h1>${esc(st.name)}</h1><p>${esc(st.bizAddress)}</p><p>${st.bizPhone?'Phone: '+esc(st.bizPhone):''}${st.bizPhone&&st.bizGst?' \u00B7 ':''}${st.bizGst?'GST: '+esc(st.bizGst):''}</p></div>
<div style="text-align:right"><b style="font-size:20px">INVOICE</b><p>No: ${esc(invNo(s))}</p><p>Date: ${esc(new Date(s.startAt).toLocaleDateString([], {day:'numeric',month:'short',year:'numeric'}))}</p><p>Time in: ${esc(clockStr(s.startAt))}</p></div></div>
<p>Billed to</p><p><b style="font-size:16px">${esc(s.name)}</b></p>${contacts[s.id]?'<p>Phone: '+esc(contacts[s.id])+'</p>':''}
<table><thead><tr><th>Description</th><th class="n">Amount</th></tr></thead><tbody>${lines.map(l=>`<tr><td>${esc(l[0])}</td><td class="n">${esc(l[1])}</td></tr>`).join('')}
<tr class="t"><td>Total</td><td class="n">${esc(money(total))}</td></tr>
<tr><td>Received${method?' ('+method+')':''}</td><td class="n">${esc(money(paid))}</td></tr>
<tr class="t"><td>Amount due</td><td class="n">${esc(money(due))}</td></tr></tbody></table>
<div class="stamp">${due<=0?'PAID':'PAYMENT PENDING'}</div>
<p class="ft">Thank you for visiting ${esc(st.name)}.</p></section>`;
}
function slipHTML(s){
const out=s.status==='completed'&&s.endedAt?s.endedAt:endOf(s);
return `<section class="slip"><div class="sl-h">${esc(settings.name)}</div><div class="sl-n">${esc(s.name)}</div><div>Ticket ${esc(ticketStr(s.ticket))} \u00B7 ${esc(AREAS[s.area].label)}</div><div>${esc(fmtMin(s.durationMin))}${s.socks&&s.socks!=='No socks'?' \u00B7 Socks '+esc(s.socks):''}</div><div>In ${esc(clockStr(s.startAt))} \u00B7 Out ${esc(clockStr(out))}</div></section>`;
}
function printSlips(list){if(!list.length)return;printHtml(list.map(slipHTML).join(''),'Wristband slips')}
$('#slipBtn').addEventListener('click',()=>{const l=selSessions();if(!l.length){toast('Tick the participants first.',true);return}printSlips(l)});
$('#invBtn').addEventListener('click',()=>{
if(!isAdmin())return;
const l=selSessions().filter(s=>s.status!=='cancelled'&&billing[s.id]);
if(!l.length){toast('Tick at least one participant who is not cancelled.',true);return}
if(l.length<selSessions().length)toast('Cancelled entries are skipped.');
printHtml(l.map(invoiceHTML).join(''),'Invoices');
});
function askForm(title,fields,okLabel,cb,note){
openDlg(`<h2>${esc(title)}</h2>${note?`<p class="hint" style="margin:0 0 10px">${esc(note)}</p>`:''}${fields.map(f=>`<label class="field"><span>${esc(f.label)}</span>${f.type==='select'?`<select data-k="${f.k}">${f.opts.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(f.value)?' selected':''}>${esc(o[1])}</option>`).join('')}</select>`:`<input data-k="${f.k}" type="${f.type||'text'}" value="${esc(f.value==null?'':f.value)}"${f.step?` step="${f.step}"`:''}${f.min!=null?` min="${f.min}"`:''}${f.max!=null?` max="${f.max}"`:''} autocomplete="off">`}</label>`).join('')}<div class="dlg-actions"><button class="btn ghost" id="afNo" type="button">Cancel</button><button class="btn primary" id="afOk" type="button">${esc(okLabel||'Save')}</button></div>`);
$('#afNo').onclick=closeDlg;
$('#afOk').onclick=async()=>{const v={};$$('#dlgBody [data-k]').forEach(e=>{v[e.dataset.k]=e.value});try{const r=await cb(v);if(r!==false)closeDlg()}catch(e){toast(e.message||'Could not save',true)}};
}
const localDate=ms=>{const d=new Date(ms),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
const METHOD_OPTS=[['cash','Cash'],['upi','UPI']];
function renderWallets(){
const q=($('#wSearch').value||'').trim().toLowerCase();
const list=Object.keys(wallets).map(k=>Object.assign({id:k},wallets[k])).filter(w=>!q||w.id.toLowerCase().includes(q)||(w.name||'').toLowerCase().includes(q)||(w.phone||'').includes(q)).sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));
$('#wBody').innerHTML=list.length?list.map(w=>`<tr><td>${esc(w.id)}</td><td>${esc(w.name||'-')}</td><td>${esc(w.phone||'-')}</td><td class="num"><b class="${w.balance<200?'lowbal':''}">${esc(money(w.balance))}</b>${w.balance<200?' <small class="lowbal">Low</small>':''}</td><td><button class="mini" data-w="top" data-id="${esc(w.id)}">Top up</button> <button class="mini adm" data-w="hist" data-id="${esc(w.id)}">History</button> <button class="mini adm" data-w="adj" data-id="${esc(w.id)}">Adjust</button></td></tr>`).join(''):'<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:26px">No prepaid cards yet. Press + New card.</td></tr>';
$('#wTotal').textContent=isAdmin()?'Total balance held on all cards: '+money(Object.keys(wallets).reduce((t,k)=>t+wallets[k].balance,0)):'';
}
$('#wSearch').addEventListener('input',renderWallets);
$('#wNew').addEventListener('click',()=>{if(!canWrite())return;askForm('New prepaid card',[{k:'card',label:'Card number'},{k:'name',label:'Customer name'},{k:'phone',label:'Phone (optional)',type:'tel'},{k:'amt',label:'First top-up amount (optional)',type:'number',min:0,step:1},{k:'bonus',label:'Bonus added (optional)',type:'number',min:0,step:1},{k:'method',label:'Paid by',type:'select',opts:METHOD_OPTS,value:'cash'}],'Create card',async v=>{
const c=v.card.trim();if(!c){toast('Enter the card number.',true);return false}
const a=num(v.amt);await B.walletCreate(c,v.name.trim(),v.phone.trim());if(a>0)await B.walletTopup(c,a,num(v.bonus),v.method,me.name);toast('Card '+c+' created'+(a>0?' with '+money(a+num(v.bonus))+'.':'.'));
})});
$('#wBody').addEventListener('click',async e=>{
const b=e.target.closest('[data-w]');if(!b||!canWrite())return;const id=b.dataset.id,w=wallets[id];if(!w)return;
if(b.dataset.w==='top')askForm('Top up card '+id,[{k:'amt',label:'Amount received',type:'number',min:1,step:1},{k:'bonus',label:'Bonus added (optional)',type:'number',min:0,step:1},{k:'method',label:'Paid by',type:'select',opts:METHOD_OPTS,value:'cash'}],'Add to card',async v=>{
const a=num(v.amt);if(a<=0){toast('Enter an amount.',true);return false}await B.walletTopup(id,a,num(v.bonus),v.method,me.name);toast(money(a+num(v.bonus))+' added to card '+id+'.')},(w.name||'Card')+' \u00B7 balance '+money(w.balance));
else if(b.dataset.w==='adj'&&isAdmin())askForm('Adjust card '+id,[{k:'d',label:'Change (use minus to reduce)',type:'number',step:1},{k:'note',label:'Reason'}],'Apply',async v=>{
const d=Number(v.d)||0;if(!d){toast('Enter an amount.',true);return false}await B.walletAdjust(id,d,v.note.trim(),me.name);toast('Balance updated.')},(w.name||'Card')+' \u00B7 balance '+money(w.balance));
else if(b.dataset.w==='hist'&&isAdmin()){
const tx=await B.rows('wallet_tx',{eq:[['wallet_id',id]],order:['at']});
openDlg(`<h2>Card ${esc(id)} history</h2><p class="hint" style="margin:0 0 8px">${esc(w.name||'')} \u00B7 balance ${esc(money(w.balance))}</p><div style="max-height:50vh;overflow:auto">${tx.length?tx.slice().reverse().map(t=>`<div class="rline"><span>${esc(new Date(Number(t.at)).toLocaleString([], {day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))} \u00B7 ${t.kind==='topup'?'Top-up'+(t.method?' ('+t.method.toUpperCase()+')':'')+(Number(t.bonus)>0?' + bonus '+money(Number(t.bonus)):''):t.kind==='spend'?'Paid a visit':'Adjustment'+(t.note?' ('+esc(t.note)+')':'')}</span><b>${t.kind==='spend'?'\u2212':Number(t.amount)<0?'':'+'}${esc(money(Math.abs(Number(t.amount))))}</b></div>`).join(''):'<p class="hint">No activity yet.</p>'}</div><div class="dlg-actions"><button class="btn primary" id="hClose" type="button">Close</button></div>`);
$('#hClose').onclick=closeDlg;
}
});
let repTok=0,repData=null;
async function renderReport(){
const d=$('#rDate');if(!d||!isAdmin())return;
if(!d.value)d.value=localDate(Date.now());
const a=d.value.split('-').map(Number),from=new Date(a[0],a[1]-1,a[2]).getTime(),to=from+864e5,tok=++repTok;
const rows=sessions.filter(s=>s.startAt>=from&&s.startAt<to),live=rows.filter(s=>s.status!=='cancelled');
let tx=[],txOk=true;try{tx=(await B.rows('wallet_tx',{gte:[['at',from]],order:['at']})).filter(t=>Number(t.at)<to)}catch(e){txOk=false}
if(tok!==repTok)return;
const sum=(l,f)=>l.reduce((t,x)=>t+f(x),0),mny=money;
const cash=sum(live,cashOf),upi=sum(live,upiOf),wal=sum(live,s=>bl(s).wallet||0);
const tc=sum(tx.filter(t=>t.kind==='topup'&&t.method==='cash'),t=>Number(t.amount)),tu=sum(tx.filter(t=>t.kind==='topup'&&t.method==='upi'),t=>Number(t.amount));
const byOffer={};live.forEach(s=>{const x=discOf(s);if(x>0){const k=bl(s).offer||'Manual discount';byOffer[k]=(byOffer[k]||0)+x}});
const cnt=f=>live.filter(f).length;
const sec=(h,r)=>({h,r});
repData=[
sec('Check-ins',[['Check-ins (not cancelled)',live.length],['Cancelled',rows.length-live.length],['Trampoline',cnt(s=>s.area==='trampoline')],['Soft play',cnt(s=>s.area==='softplay')],['New customers',cnt(s=>s.ctype==='new')],['Existing customers',cnt(s=>s.ctype==='existing')]]),
sec('Money received',[['Cash from bills',mny(cash)],['UPI from bills',mny(upi)],['Cash from prepaid top-ups',mny(tc)],['UPI from prepaid top-ups',mny(tu)],['Total money received',mny(cash+upi+tc+tu)]]),
sec('Bills',[['Total bill amount',mny(sum(live,dueOf))],['Paid from prepaid cards (not new money)',mny(wal)],['Still pending',mny(sum(live,owedOf))],['Extra time charged',mny(sum(live,s=>bl(s).extTotal||0))],['Discounts given',mny(sum(live,discOf))]].concat(Object.keys(byOffer).map(k=>['   '+k,mny(byOffer[k])])))
];
const boldRows=['Total money received'];
$('#reportBody').innerHTML=(from<sinceMs()?'<p class="hint" style="color:var(--over)">This date is older than the data window loaded on this device, so the numbers may be incomplete. Increase the data window above the dashboard.</p>':'')+(txOk?'':'<p class="hint" style="color:var(--over)">Prepaid top-ups could not be loaded.</p>')+repData.map(x=>`<h3 style="margin:16px 0 4px">${esc(x.h)}</h3>${x.r.map(r=>`<div class="rline${boldRows.includes(r[0])?' t':''}"><span>${esc(r[0])}</span><b>${esc(String(r[1]))}</b></div>`).join('')}`).join('')+'<p class="hint" style="margin-top:14px">Based on the check-in date of each entry. Payments recorded later for an earlier entry count on the entry\u2019s check-in date. Prepaid top-ups count on the day they were received.</p>';
}
$('#rDate').addEventListener('change',renderReport);
$('#rPrint').addEventListener('click',()=>{if(!repData)return;const st=settings;printHtml(`<section class="inv"><div class="ih"><div><img src="${LOGO}" alt=""><h1>${esc(st.name)}</h1><p>Daily closing report</p></div><div style="text-align:right"><p>Date: ${esc($('#rDate').value)}</p></div></div>${repData.map(x=>`<h3>${esc(x.h)}</h3><table><tbody>${x.r.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${esc(String(r[1]))}</td></tr>`).join('')}</tbody></table>`).join('')}</section>`,'Daily report '+$('#rDate').value)});
/* ===== hidden finance page (owner only, own password) ===== */
const FIN_FROM='2025-01-01';
const FIN_EXP_CATS=['Salary','E-bill','Rent','Interest','EMI','Water','Repairs & maintenance','Cleaning','Snacks & supplies','Marketing','Transport','Material purchase','Hand loan payment','Internet & phone','Taxes & licenses','Office supplies','Other'];
const FIN_INC_CATS=['Party / event','Canteen / snacks','Other income'];
const FIN_MODES=[['cash','Cash'],['upi','UPI'],['bank','Bank transfer']];
const modeLbl=m=>m==='cash'?'Cash':m==='upi'?'UPI':m==='bank'?'Bank transfer':'Not stated';
let finOK=false,F=null,finTab='over',finMonth=localDate(Date.now()).slice(0,7),finTaps=[];
const finIsOwner=()=>!!me&&isOwnerEmail(String(me.email||'').toLowerCase());
const fsum=(l,f)=>l.reduce((t,x)=>t+f(x),0);
const dim=m=>{const a=m.split('-');return new Date(+a[0],+a[1],0).getDate()};
const mLabel=m=>{const a=m.split('-');return new Date(+a[0],+a[1]-1,1).toLocaleDateString([], {month:'long',year:'numeric'})};
const dLabel=s=>{const a=String(s).split('-');return new Date(+a[0],+a[1]-1,+a[2]).toLocaleDateString([], {day:'numeric',month:'short',year:'numeric'})};
const newId=()=>crypto.randomUUID();
const sha=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))).map(b=>b.toString(16).padStart(2,'0')).join('');
document.addEventListener('click',e=>{
if(!e.target.closest('img.logo'))return;
const t=Date.now();finTaps=finTaps.filter(x=>t-x<5000);finTaps.push(t);
if(finTaps.length>=7){finTaps=[];if(finIsOwner())finStart()}
});
async function finStart(){
const root=$('#finRoot');root.hidden=false;root.innerHTML='<p class="hint">Opening...</p>';
try{
const r=await B.rows('fin_settings',{eq:[['id','pw']]});
if(finOK){await finLoad();finRender();return}
finGate(r.length&&r[0].data&&r[0].data.hash?r[0].data:null);
}catch(e){root.hidden=true;toast('Could not open: '+(e.message||''),true)}
}
function finGate(pw){
$('#finRoot').innerHTML=`<div class="panel" style="max-width:420px;margin:60px auto"><h2>${pw?'Finance password':'Set a finance password'}</h2><p class="hint" style="margin:0 0 10px">${pw?'This page has its own password.':'Choose a password only you know (at least 6 characters). You will need it every time you open this page.'}</p>
<label class="field"><span>Password</span><input id="fpw" type="password" autocomplete="off"></label>${pw?'':'<label class="field"><span>Confirm password</span><input id="fpw2" type="password" autocomplete="off"></label>'}
<div class="dlg-actions"><button class="btn ghost" id="fClose" type="button">Close</button><button class="btn primary" id="fGo" type="button">${pw?'Open':'Save password'}</button></div></div>`;
$('#fpw').focus();
$('#fGo').onclick=async()=>{
const v=$('#fpw').value;
try{
if(pw){if(await sha(pw.salt+v)!==pw.hash){toast('Wrong password.',true);return}}
else{if(v.length<6){toast('Use at least 6 characters.',true);return}if(v!==$('#fpw2').value){toast('The two passwords do not match.',true);return}
const salt=newId();await B.save('fin_settings',{id:'pw',data:{salt,hash:await sha(salt+v)}})}
finOK=true;await finLoad();finRender();
}catch(e){toast(e.message||'Could not open.',true)}
};
$('#fpw').addEventListener('keydown',e=>{if(e.key==='Enter')$('#fGo').click()});
}
async function finLoad(){
const [emps,att,pays,ents,loans,lpays,inc,vis]=await Promise.all([B.rows('fin_employees',{order:['name']}),B.rows('fin_attendance',{gte:[['day',FIN_FROM]]}),B.rows('fin_salary_payments',{gte:[['paid_on',FIN_FROM]]}),B.rows('fin_entries',{gte:[['day',FIN_FROM]]}),B.rows('fin_loans',{order:['lender']}),B.rows('fin_loan_payments',{}),B.rpcRows('fin_income_daily',{p_from:FIN_FROM}),B.rpcRows('fin_visit_stats',{p_from:FIN_FROM}).catch(()=>[])]);
F={emps,att,pays,ents,loans,lpays,inc,vis};
}
const finReload=async()=>{await finLoad();finRender()};
function empMonth(e,m){
const days=dim(m),att=F.att.filter(a=>a.emp_id===e.id&&a.day.slice(0,7)===m),n=s=>att.filter(a=>a.status===s).length;
const absent=n('A')+n('H')*0.5,sal=Number(e.monthly_salary),ded=Math.round(sal/days*absent),gross=sal-ded;
const adv=fsum(F.pays.filter(p=>p.emp_id===e.id&&p.month===m&&p.kind==='advance'),p=>Number(p.amount));
const paid=fsum(F.pays.filter(p=>p.emp_id===e.id&&p.month===m&&p.kind==='salary'),p=>Number(p.amount));
return {days,P:n('P'),A:n('A'),H:n('H'),L:n('L'),absent,ded,gross,adv,paid,due:Math.max(0,gross-adv-paid)};
}
function nextPay(e,m){const a=m.split('-');return localDate(new Date(+a[0],+a[1],Math.min(e.pay_day||1,28)).getTime())}
function loanInfo(l){
const lp=F.lpays.filter(p=>p.loan_id===l.id),paidP=fsum(lp,p=>Number(p.principal_part)),out=Math.max(0,Number(l.principal)-paidP);
const now=new Date(),todayS=localDate(now.getTime()),thisM=todayS.slice(0,7),paidThis=lp.some(p=>p.paid_on.slice(0,7)===thisM);
const day=String(Math.min(l.emi_day||1,28)).padStart(2,'0');
let next='',dueNow=0;
if(l.kind==='long'){
if(out>0){if(paidThis){next=localDate(new Date(now.getFullYear(),now.getMonth()+1,+day).getTime())}else{next=thisM+'-'+day;if(next<=todayS)dueNow=Number(l.emi)}}
}else{next=l.due_date||'';if(out>0&&next&&next<=todayS)dueNow=out}
const emisPaid=Number(l.emis_paid||0)+(l.kind==='long'?lp.length:0),tenure=Number(l.tenure||0);
const rate=Number(l.rate||0),monthInt=out*(l.rate_unit==='month'?rate/100:rate/1200);
return {paidP,out,next,dueNow,emisPaid,tenure,emisLeft:tenure>0?Math.max(0,tenure-emisPaid):null,present:l.kind==='long'?dueNow:out,monthInt};
}
const tbl=(heads,rows)=>`<div class="scroll"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows||`<tr><td colspan="${heads.length}" style="text-align:center;color:var(--muted);padding:20px">Nothing yet</td></tr>`}</tbody></table></div>`;
const rl=(a,b,t)=>`<div class="rline${t?' t':''}"><span>${a}</span><b>${b}</b></div>`;
function finRender(){
const root=$('#finRoot'),m=finMonth,tabs=[['over','Overview'],['dash','Dashboard'],['att','Attendance'],['sal','Salaries'],['inc','Income & expenses'],['loan','Loans']];
const act=F.emps.filter(e=>e.active);
let body='';
if(finTab==='over'){
const inc=F.inc.filter(r=>r.day.slice(0,7)===m),auto=fsum(inc,r=>Number(r.bills_cash)+Number(r.bills_upi)+Number(r.topup_cash)+Number(r.topup_upi));
const man=fsum(F.ents.filter(x=>x.kind==='income'&&x.day.slice(0,7)===m),x=>Number(x.amount));
const exM=fsum(F.ents.filter(x=>x.kind==='expense'&&x.day.slice(0,7)===m),x=>Number(x.amount));
const exS=fsum(F.pays.filter(p=>p.paid_on.slice(0,7)===m),p=>Number(p.amount));
const exL=fsum(F.lpays.filter(p=>p.paid_on.slice(0,7)===m),p=>Number(p.amount));
const mIn=r=>F.ents.filter(x=>x.kind==='income'&&x.day.slice(0,7)===m&&x.method===r).reduce((s2,x)=>s2+Number(x.amount),0);
const cashIn=fsum(inc,r=>Number(r.bills_cash)+Number(r.topup_cash))+mIn('cash'),upiIn=fsum(inc,r=>Number(r.bills_upi)+Number(r.topup_upi))+mIn('upi');
const xs=[].concat(F.ents.filter(x=>x.kind==='expense'&&x.day.slice(0,7)===m),F.pays.filter(p=>p.paid_on.slice(0,7)===m),F.lpays.filter(p=>p.paid_on.slice(0,7)===m));
const cashEx=fsum(xs.filter(x=>x.method==='cash'),x=>Number(x.amount)),upiEx=fsum(xs.filter(x=>x.method==='upi'),x=>Number(x.amount));
const cats={};F.ents.filter(x=>x.kind==='expense'&&x.day.slice(0,7)===m).forEach(x=>{const k=x.category||'Other';cats[k]=(cats[k]||0)+Number(x.amount)});if(exS)cats['Salaries and advances']=(cats['Salaries and advances']||0)+exS;if(exL)cats['EMI and loan repayments']=(cats['EMI and loan repayments']||0)+exL;
const catPanel='<div class="panel" style="margin-top:14px"><h2>Expenses by category</h2>'+(Object.keys(cats).length?Object.keys(cats).sort((a,b)=>cats[b]-cats[a]).map(k=>rl(esc(k),money(cats[k]))).join(''):'<p class="hint">No expenses this month.</p>')+'</div>';
const tin=auto+man,tex=exM+exS+exL,act2=F.loans.filter(l=>l.active).map(l=>Object.assign({l},loanInfo(l)));
const sd=fsum(act,e=>empMonth(e,m).due);
body=`<div class="panel"><h2>${esc(mLabel(m))}</h2>${rl('Income from the park (bills paid in cash/UPI + prepaid top-ups)',money(auto))}${rl('Other income entered',money(man))}${rl('Total income',money(tin),1)}${rl('Received in cash',money(cashIn))}${rl('Received by UPI',money(upiIn))}${rl('Bank / not stated',money(tin-cashIn-upiIn))}${rl('Expenses entered',money(exM))}${rl('Salaries and advances paid',money(exS))}${rl('Loan EMIs and repayments paid',money(exL))}${rl('Total expenses',money(tex),1)}${rl('Paid in cash',money(cashEx))}${rl('Paid by UPI',money(upiEx))}${rl('Bank / not stated',money(tex-cashEx-upiEx))}${rl('Profit / (loss)',`<span class="${tin-tex<0?'neg':''}">${money(tin-tex)}</span>`,1)}</div>
${catPanel}
<div class="panel" style="margin-top:14px"><h2>Salaries</h2>${rl('Still to pay for this month',money(sd))}${act.length?rl('Next salary date',esc(dLabel(nextPay(act[0],m)))):''}</div>
<div class="panel" style="margin-top:14px"><h2>Loans</h2>${rl('Total outstanding',money(fsum(act2,x=>x.out)),1)}${rl('EMIs per month',money(fsum(act2.filter(x=>x.l.kind==='long'&&x.out>0),x=>Number(x.l.emi))))}${rl('Short-term loans outstanding',money(fsum(act2.filter(x=>x.l.kind==='short'),x=>x.out)))}${rl('Hand loans outstanding',money(fsum(act2.filter(x=>x.l.kind==='hand'),x=>x.out)))}${rl('EMIs due now',money(fsum(act2.filter(x=>x.l.kind==='long'),x=>x.dueNow)))}${act2.filter(x=>x.out>0&&x.next).sort((a,b)=>a.next.localeCompare(b.next)).slice(0,1).map(x=>rl('Next payment due',esc(x.l.lender)+' \u00B7 '+esc(dLabel(x.next)))).join('')}</div>
<p class="hint" style="margin-top:12px">Park income is available from the day the tracker was started; earlier months show only the expenses you enter. Park income counts money received on bills by check-in day and prepaid top-ups; paying from a prepaid card is not counted again.</p>`;
}else if(finTab==='dash'){
body=finDashBody(m);
}else if(finTab==='att'){
const days=dim(m),cur=finMonth===localDate(Date.now()).slice(0,7);
body=`<div class="panel"><h2>Attendance \u00B7 ${esc(mLabel(m))}</h2><p class="hint" style="margin:0 0 10px">Tap a box to change: P present, A absent, H half day, L paid leave, blank not marked. Blank counts as present for salary.</p>
<div class="acts" style="margin-bottom:10px"><button class="btn ghost" data-fa="addemp" type="button">+ Add employee</button>${cur?'<button class="btn ghost" data-fa="allp" type="button">Mark everyone present today</button>':''}</div>
<div class="scroll"><table class="att"><thead><tr><th style="text-align:left">Employee</th>${Array.from({length:days},(_,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody>${act.map(e=>`<tr><td style="text-align:left;white-space:nowrap">${esc(e.name)}</td>${Array.from({length:days},(_,i)=>{const d=m+'-'+String(i+1).padStart(2,'0'),a=F.att.find(x=>x.emp_id===e.id&&x.day===d);return `<td><button type="button" data-fa="att:${e.id}|${d}" style="${a?(a.status==='A'?'background:#FFE4E9':a.status==='H'?'background:#FFF4D6':a.status==='L'?'background:#E6F0FF':'background:#E8FBF1'):''}">${a?a.status:''}</button></td>`}).join('')}</tr>`).join('')||`<tr><td colspan="${days+1}" style="padding:20px;color:var(--muted)">Add an employee to start.</td></tr>`}</tbody></table></div></div>`;
}else if(finTab==='sal'){
const rows=act.map(e=>{const s=empMonth(e,m);return `<tr><td>${esc(e.name)}<span class="sub">${esc(e.role||'')}</span></td><td class="num">${money(Number(e.monthly_salary))}</td><td class="num">${s.absent}</td><td class="num">${money(s.ded)}</td><td class="num">${money(s.gross)}</td><td class="num">${money(s.adv)}</td><td class="num">${money(s.paid)}</td><td class="num"><b>${money(s.due)}</b></td><td>${esc(dLabel(nextPay(e,m)))}</td><td><button class="mini" data-fa="paysal:${e.id}" type="button">Pay salary</button> <button class="mini" data-fa="adv:${e.id}" type="button">Advance</button> <button class="mini" data-fa="editemp:${e.id}" type="button">Edit</button></td></tr>`}).join('');
const pl=F.pays.filter(p=>p.month===m).sort((a,b)=>b.paid_on.localeCompare(a.paid_on));
body=`<div class="panel"><h2>Salaries \u00B7 ${esc(mLabel(m))}</h2><p class="hint" style="margin:0 0 10px">Payable = salary minus (salary \u00F7 days in month) for each absent day (half day counts 0.5). Advances are deducted. Salary for this month is paid on the pay day of the next month.</p><div class="acts" style="margin-bottom:10px"><button class="btn ghost" data-fa="addemp" type="button">+ Add employee</button></div>${tbl(['Employee','Salary','Absent days','Deduction','Payable','Advances','Paid','Due','Next payment',''],rows)}</div>
<div class="panel" style="margin-top:14px"><h2>Payments recorded for ${esc(mLabel(m))}</h2>${pl.length?pl.map(p=>{const e=F.emps.find(x=>x.id===p.emp_id)||{name:'?'};return `<div class="rline"><span>${esc(dLabel(p.paid_on))} \u00B7 ${esc(e.name)} \u00B7 ${p.kind==='advance'?'Advance':'Salary'}${p.note?' ('+esc(p.note)+')':''}</span><span><b>${money(Number(p.amount))}</b> <button class="mini bad" data-fa="del:fin_salary_payments:${p.id}" type="button">Remove</button></span></div>`}).join(''):'<p class="hint">No payments yet.</p>'}</div>`;
}else if(finTab==='inc'){
const inc=F.inc.filter(r=>r.day.slice(0,7)===m).sort((a,b)=>b.day.localeCompare(a.day)),en=F.ents.filter(x=>x.day.slice(0,7)===m).sort((a,b)=>b.day.localeCompare(a.day));
body=`<div class="panel"><h2>Income and expenses \u00B7 ${esc(mLabel(m))}</h2><div class="acts" style="margin-bottom:10px"><button class="btn ghost" data-fa="ent:income" type="button">+ Add income</button><button class="btn ghost" data-fa="ent:expense" type="button">+ Add expense</button><button class="btn ghost" data-fa="imp" type="button">Import expenses (CSV)</button></div>
<div class="acts" style="margin-bottom:10px;align-items:end"><label class="field" style="margin:0"><span>Export period</span><select id="fExpRange"><option value="m">This month</option><option value="all">All months</option></select></label><button class="btn ghost" data-fa="exp:inc" type="button">Export income CSV</button><button class="btn ghost" data-fa="exp:exp" type="button">Export expenses CSV</button></div>
${en.length?en.map(x=>`<div class="rline"><span>${esc(dLabel(x.day))} \u00B7 ${x.kind==='income'?'Income':'Expense'} \u00B7 ${esc(x.category||'-')}${x.method?' \u00B7 '+modeLbl(x.method):''}${x.note?' ('+esc(x.note)+')':''}</span><span><b class="${x.kind==='expense'?'neg':''}">${money(Number(x.amount))}</b> <button class="mini bad" data-fa="del:fin_entries:${x.id}" type="button">Remove</button></span></div>`).join(''):'<p class="hint">No manual entries this month.</p>'}</div>
<div class="panel" style="margin-top:14px"><h2>Park income by day (automatic)</h2>${inc.length?inc.map(r=>rl(esc(dLabel(r.day))+' <span class="sub">bills: cash '+money(Number(r.bills_cash))+', UPI '+money(Number(r.bills_upi))+(Number(r.topup_cash)+Number(r.topup_upi)?' \u00B7 prepaid top-ups: cash '+money(Number(r.topup_cash))+', UPI '+money(Number(r.topup_upi)):'')+'</span>',money(Number(r.bills_cash)+Number(r.bills_upi)+Number(r.topup_cash)+Number(r.topup_upi)))).join(''):'<p class="hint">No park income recorded this month.</p>'}</div>`;
}else{
const ls=F.loans.map(l=>Object.assign({l},loanInfo(l)));
const rows=ls.map(x=>`<tr><td>${esc(x.l.lender)}<span class="sub">${x.l.active?'':'Closed \u00B7 '}${x.l.kind==='short'?'Short-term':x.l.kind==='hand'?'Hand loan':'EMI loan'}${x.l.note?' \u00B7 '+esc(x.l.note):''}</span></td><td class="num">${money(Number(x.l.principal))}</td><td class="num">${Number(x.l.rate)}%<span class="sub">per ${x.l.rate_unit==='month'?'month':'year'}</span></td><td class="num">${x.l.kind==='long'?money(Number(x.l.emi)):'-'}</td><td class="num">${x.l.kind==='long'?(x.emisPaid+(x.tenure?' of '+x.tenure:'')+(x.emisLeft!=null?'<span class="sub">'+x.emisLeft+' left</span>':'')):'-'}</td><td class="num">${money(x.paidP)}</td><td class="num"><b>${money(x.out)}</b></td><td class="num">${x.out<=0?'-':x.l.kind==='long'?(x.dueNow>0?'<b class="neg">'+money(x.dueNow)+'</b><span class="sub">due now</span>':'<span class="sub">nothing due now</span>'):'<b>'+money(x.out)+'</b>'+(x.monthInt>0?'<span class="sub">interest about '+money(Math.round(x.monthInt))+' a month</span>':'')}</td><td>${x.out>0&&x.next?esc(dLabel(x.next)):'-'}</td><td><button class="mini" data-fa="paylon:${x.l.id}" type="button">Record payment</button> <button class="mini" data-fa="editloan:${x.l.id}" type="button">Edit</button></td></tr>`).join('');
const live=ls.filter(x=>x.l.active);
const lp=F.lpays.slice().sort((a,b)=>b.paid_on.localeCompare(a.paid_on)).slice(0,15);
body=`<div class="panel"><h2>Loans</h2>${rl('Total outstanding',money(fsum(live,x=>x.out)),1)}${rl('EMIs per month',money(fsum(live.filter(x=>x.l.kind==='long'&&x.out>0),x=>Number(x.l.emi))))}${rl('Short-term loans outstanding',money(fsum(live.filter(x=>x.l.kind==='short'),x=>x.out)))}${rl('Hand loans outstanding',money(fsum(live.filter(x=>x.l.kind==='hand'),x=>x.out)))}${rl('EMIs due now',money(fsum(live.filter(x=>x.l.kind==='long'),x=>x.dueNow)),1)}<div class="acts" style="margin:12px 0"><button class="btn ghost" data-fa="addloan" type="button">+ Add loan</button><button class="btn ghost" data-fa="addloan:hand" type="button">+ Add hand loan</button></div>${tbl(['Lender','Borrowed / outstanding at start','Rate','EMI','EMIs paid','Principal repaid','Outstanding','Present due','Next due',''],rows)}</div>
<div class="panel" style="margin-top:14px"><h2>Recent loan payments</h2>${lp.length?lp.map(p=>{const l=F.loans.find(x=>x.id===p.loan_id)||{lender:'?'};return `<div class="rline"><span>${esc(dLabel(p.paid_on))} \u00B7 ${esc(l.lender)} \u00B7 principal ${money(Number(p.principal_part))}, interest ${money(Number(p.interest_part))}${p.method?' \u00B7 '+modeLbl(p.method):''}</span><span><b>${money(Number(p.amount))}</b> <button class="mini bad" data-fa="del:fin_loan_payments:${p.id}" type="button">Remove</button></span></div>`}).join(''):'<p class="hint">No payments yet.</p>'}</div>`;
}
root.innerHTML=`<div class="fin-top"><h2 style="margin:0">Finance (private)</h2><div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end"><label class="field" style="margin:0"><span>Month</span><input id="fMonth" type="month" min="2025-01" value="${m}"></label><button class="btn ghost" data-fa="pw" type="button">Change password</button><button class="btn primary" data-fa="close" type="button">Lock and close</button></div></div><div class="fin-tabs">${tabs.map(t=>`<button class="btn ghost" data-ft="${t[0]}" aria-selected="${finTab===t[0]}" type="button">${t[1]}</button>`).join('')}</div>${body}`;
}
$('#finRoot').addEventListener('change',e=>{if(e.target.id==='fMonth'&&e.target.value&&e.target.value>='2025-01'){finMonth=e.target.value;finRender()}});
$('#finRoot').addEventListener('click',async e=>{
const t=e.target.closest('[data-ft]');if(t){finTab=t.dataset.ft;finRender();return}
if(e.target.id==='fClose'){finOK=false;$('#finRoot').hidden=true;$('#finRoot').innerHTML='';return}
const b=e.target.closest('[data-fa]');if(!b||!F)return;
const [a,x,y]=b.dataset.fa.split(':'),today=localDate(Date.now()),sv=async(t2,row,c)=>{await B.save(t2,row,c);await finReload()};
if(a==='close'){finOK=false;$('#finRoot').hidden=true;$('#finRoot').innerHTML=''}
else if(a==='pw')askForm('Change finance password',[{k:'p1',label:'New password',type:'password'},{k:'p2',label:'Confirm new password',type:'password'}],'Change',async v=>{if(v.p1.length<6){toast('Use at least 6 characters.',true);return false}if(v.p1!==v.p2){toast('The passwords do not match.',true);return false}const salt=newId();await B.save('fin_settings',{id:'pw',data:{salt,hash:await sha(salt+v.p1)}});toast('Password changed.')});
else if(a==='att'){const [eid,d]=x.split('|'),cur=F.att.find(z=>z.emp_id===eid&&z.day===d),ord=['','P','A','H','L'],nx=ord[(ord.indexOf(cur?cur.status:'')+1)%5];
if(nx===''){F.att=F.att.filter(z=>!(z.emp_id===eid&&z.day===d));await B.del('fin_attendance',{emp_id:eid,day:d})}else{if(cur)cur.status=nx;else F.att.push({emp_id:eid,day:d,status:nx});await B.save('fin_attendance',{emp_id:eid,day:d,status:nx},'emp_id,day')}
finRender()}
else if(a==='allp'){for(const e2 of F.emps.filter(z=>z.active)){if(!F.att.some(z=>z.emp_id===e2.id&&z.day===today))await B.save('fin_attendance',{emp_id:e2.id,day:today,status:'P'},'emp_id,day')}await finReload();toast('Marked present for today.')}
else if(a==='addemp'||a==='editemp'){const e2=a==='editemp'?F.emps.find(z=>z.id===x):null;
askForm(e2?'Edit employee':'Add employee',[{k:'name',label:'Name',value:e2?e2.name:''},{k:'role',label:'Role',value:e2?e2.role:''},{k:'sal',label:'Monthly salary',type:'number',min:0,step:1,value:e2?e2.monthly_salary:''},{k:'pd',label:'Pay day of the month (1 to 28)',type:'number',min:1,step:1,value:e2?e2.pay_day:1},{k:'jd',label:'Joining date',type:'date',value:e2?e2.join_date:''},{k:'act',label:'Status',type:'select',opts:[['1','Working'],['0','Left']],value:e2&&!e2.active?'0':'1'}],'Save',async v=>{
if(!v.name.trim()){toast('Enter the name.',true);return false}
await sv('fin_employees',{id:e2?e2.id:newId(),name:v.name.trim(),role:v.role.trim(),monthly_salary:num(v.sal),pay_day:Math.min(28,Math.max(1,parseInt(v.pd,10)||1)),join_date:v.jd||null,active:v.act==='1'})})}
else if(a==='paysal'||a==='adv'){const e2=F.emps.find(z=>z.id===x),s=empMonth(e2,finMonth),adv=a==='adv';
askForm((adv?'Advance for ':'Pay salary to ')+e2.name,[{k:'amt',label:'Amount',type:'number',min:1,step:1,value:adv?'':s.due},{k:'mode',label:'Paid by',type:'select',opts:FIN_MODES,value:'cash'},{k:'date',label:'Date paid',type:'date',value:today},{k:'note',label:'Note (optional)'}],'Record',async v=>{
if(num(v.amt)<=0){toast('Enter the amount.',true);return false}
await sv('fin_salary_payments',{id:newId(),emp_id:e2.id,month:finMonth,amount:num(v.amt),kind:adv?'advance':'salary',paid_on:v.date||today,method:v.mode,note:v.note.trim()||null})},'For '+mLabel(finMonth)+'. Salary due now: '+money(s.due))}
else if(a==='ent'){askForm(x==='income'?'Add income':'Add expense',[{k:'amt',label:'Amount',type:'number',min:1,step:1},{k:'cat',label:'Category',type:'select',opts:(x==='income'?FIN_INC_CATS:FIN_EXP_CATS).map(c=>[c,c]),value:x==='income'?'Other income':'Other'},{k:'mode',label:x==='income'?'Received by':'Paid by',type:'select',opts:FIN_MODES,value:'cash'},{k:'date',label:'Date',type:'date',value:today},{k:'note',label:'Note (optional)'}],'Save',async v=>{
if(num(v.amt)<=0){toast('Enter the amount.',true);return false}if((v.date||today)<FIN_FROM){toast('Dates before January 2025 are not accepted.',true);return false}
await sv('fin_entries',{id:newId(),day:v.date||today,kind:x,category:v.cat,method:v.mode,amount:num(v.amt),note:v.note.trim()||null})})}
else if(a==='addloan'||a==='editloan'){const l=a==='editloan'?F.loans.find(z=>z.id===x):null;
askForm(l?'Edit loan':'Add loan',[{k:'lender',label:'Lender / bank / person',value:l?l.lender:''},{k:'kind',label:'Type',type:'select',opts:[['long','EMI loan'],['short','Short-term loan'],['hand','Hand loan (from a person)']],value:l?l.kind:(x==='hand'?'hand':'long')},{k:'pr',label:'Amount borrowed, or outstanding when you start tracking',type:'number',min:0,step:1,value:l?l.principal:''},{k:'rate',label:'Interest rate (%)',type:'number',min:0,step:0.1,value:l?l.rate:0},{k:'ru',label:'Rate is per',type:'select',opts:[['year','Year'],['month','Month (usual for hand loans)']],value:l?l.rate_unit||'year':'year'},{k:'emi',label:'EMI per month (EMI loans)',type:'number',min:0,step:1,value:l?l.emi:0},{k:'eday',label:'EMI day of the month (1 to 28)',type:'number',min:1,step:1,value:l?l.emi_day:1},{k:'ten',label:'Total number of EMIs (EMI loans)',type:'number',min:0,step:1,value:l?l.tenure:0},{k:'paidn',label:'EMIs already paid before using this tracker',type:'number',min:0,step:1,value:l?l.emis_paid:0},{k:'due',label:'Due date (short-term loans)',type:'date',value:l&&l.due_date?l.due_date:''},{k:'note',label:'Note',value:l&&l.note?l.note:''},{k:'act',label:'Status',type:'select',opts:[['1','Running'],['0','Closed']],value:l&&!l.active?'0':'1'}],'Save',async v=>{
if(!v.lender.trim()){toast('Enter the lender.',true);return false}
await sv('fin_loans',{id:l?l.id:newId(),lender:v.lender.trim(),kind:v.kind,principal:num(v.pr),rate:num(v.rate),emi:num(v.emi),emi_day:Math.min(28,Math.max(1,parseInt(v.eday,10)||1)),rate_unit:v.ru,tenure:Math.max(0,parseInt(v.ten,10)||0),emis_paid:Math.max(0,parseInt(v.paidn,10)||0),start_date:l?l.start_date:today,due_date:v.due||null,note:v.note.trim()||null,active:v.act==='1'})})}
else if(a==='paylon'){const l=F.loans.find(z=>z.id===x),li=loanInfo(l),intr=Math.round(li.monthInt);
askForm('Record payment: '+l.lender,[{k:'amt',label:'Amount paid',type:'number',min:1,step:1,value:l.kind==='long'?l.emi:''},{k:'int',label:'of which interest',type:'number',min:0,step:1,value:l.kind==='long'?intr:0},{k:'mode',label:'Paid by',type:'select',opts:FIN_MODES,value:'cash'},{k:'date',label:'Date paid',type:'date',value:today},{k:'note',label:'Note (optional)'}],'Record',async v=>{
const amt=num(v.amt),i=Math.min(amt,num(v.int));if(amt<=0){toast('Enter the amount.',true);return false}
await sv('fin_loan_payments',{id:newId(),loan_id:l.id,paid_on:v.date||today,amount:amt,principal_part:amt-i,interest_part:i,method:v.mode,note:v.note.trim()||null})},'Outstanding now: '+money(li.out)+'. Interest is suggested from the rate; change it if your statement differs. Principal = amount minus interest.')}
else if(a==='exp'){finExport(x)}
else if(a==='imp'){finImportStart()}
else if(a==='del'&&confirm('Remove this entry?')){await B.del(x,{id:y});await finReload()}
});

function finExport(which){
const all=($('#fExpRange')||{}).value==='all',inM=d=>all||d.slice(0,7)===finMonth,tag=all?'all-months':finMonth;
if(which==='inc'){
const days={},get=d=>days[d]||(days[d]={bc:0,bu:0,tc:0,tu:0,oc:0,ou:0,oo:0});
F.inc.filter(r=>inM(r.day)).forEach(r=>{const o=get(r.day);o.bc+=Number(r.bills_cash);o.bu+=Number(r.bills_upi);o.tc+=Number(r.topup_cash);o.tu+=Number(r.topup_upi)});
F.ents.filter(x=>x.kind==='income'&&inM(x.day)).forEach(x=>{const o=get(x.day),a2=Number(x.amount);if(x.method==='cash')o.oc+=a2;else if(x.method==='upi')o.ou+=a2;else o.oo+=a2});
const tot=new Array(11).fill(0);tot[0]='TOTAL';
const rows=Object.keys(days).sort().map(d=>{const o=days[d],c=o.bc+o.tc+o.oc,u=o.bu+o.tu+o.ou,r=[d,o.bc,o.bu,o.tc,o.tu,o.oc,o.ou,o.oo,c,u,c+u+o.oo];for(let i=1;i<11;i++)tot[i]+=r[i];return r});
exportCsv('UFH-income-'+tag+'.csv',['Date','Park bills - Cash','Park bills - UPI','Prepaid top-up - Cash','Prepaid top-up - UPI','Other income - Cash','Other income - UPI','Other income - Bank / not stated','Total Cash','Total UPI','Total income'],rows.concat([tot]));
}else{
const L=[];
F.ents.filter(x=>x.kind==='expense'&&inM(x.day)).forEach(x=>L.push({d:x.day,c:x.category||'Other',n:x.note||'',m:x.method,a:Number(x.amount),i:''}));
F.pays.filter(p=>inM(p.paid_on)).forEach(p=>{const e=F.emps.find(z=>z.id===p.emp_id)||{name:'?'};L.push({d:p.paid_on,c:p.kind==='advance'?'Salary advance':'Salary',n:e.name+' ('+p.month+')'+(p.note?' '+p.note:''),m:p.method,a:Number(p.amount),i:''})});
F.lpays.filter(p=>inM(p.paid_on)).forEach(p=>{const l=F.loans.find(z=>z.id===p.loan_id)||{lender:'?',kind:'long'};L.push({d:p.paid_on,c:l.kind==='long'?'EMI':l.kind==='hand'?'Hand loan repayment':'Short-term loan repayment',n:l.lender+(p.note?' '+p.note:''),m:p.method,a:Number(p.amount),i:Number(p.interest_part)})});
L.sort((a,b)=>a.d.localeCompare(b.d));
const tot=['TOTAL','','','',0,0,0,0,0];
const rows=L.map(x=>{const r=[x.d,x.c,x.n,modeLbl(x.m),x.m==='cash'?x.a:0,x.m==='upi'?x.a:0,x.m==='cash'||x.m==='upi'?0:x.a,x.a,x.i];for(let i=4;i<9;i++)tot[i]+=Number(r[i])||0;return r});
exportCsv('UFH-expenses-'+tag+'.csv',['Date','Category','Description','Mode','Cash','UPI','Bank / not stated','Amount','Of which interest'],rows.concat([tot]));
}
}
function parseCsv(t){
t=t.replace(/^\uFEFF/,'');const first=t.split(/\r?\n/)[0]||'',dl=(first.split('\t').length>first.split(',').length)?'\t':(first.split(';').length>first.split(',').length?';':',');
const rows=[];let r=[],c='',q=false;
for(let i=0;i<t.length;i++){const ch=t[i];
if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
else if(ch==='"')q=true;
else if(ch===dl){r.push(c);c=''}
else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.some(x=>x.trim()!==''))rows.push(r);r=[]}
else c+=ch}
r.push(c);if(r.some(x=>x.trim()!==''))rows.push(r);return rows;
}
function finDate(s){
s=String(s||'').trim();let m;
if((m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/)))return fmtD(+m[1],+m[2],+m[3]);
if((m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2}|\d{4})$/)))return fmtD(m[3].length===2?2000+ +m[3]:+m[3],+m[2],+m[1]);
const mons=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
if((m=s.match(/^(\d{1,2})[\s-]+([A-Za-z]{3,})[a-z]*[\s,-]+(\d{2}|\d{4})$/))){const mi=mons.indexOf(m[2].slice(0,3).toLowerCase());if(mi>=0)return fmtD(m[3].length===2?2000+ +m[3]:+m[3],mi+1,+m[1])}
return null;
}
function fmtD(y,mo,d){if(mo<1||mo>12||d<1||d>31)return null;const dt=new Date(y,mo-1,d);if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return null;return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')}
function finCat(raw){
const s=String(raw||'').trim(),l=s.toLowerCase();
const map=[[/salar|wage|payroll|staff/,'Salary'],[/e-?bill|electric|\beb\b|current bill|power/,'E-bill'],[/rent/,'Rent'],[/interest/,'Interest'],[/\bemi\b|instal/,'EMI'],[/water/,'Water'],[/repair|maint/,'Repairs & maintenance'],[/clean|house ?keep/,'Cleaning'],[/snack|suppl|canteen|grocer/,'Snacks & supplies'],[/market|advert|\bads?\b|promo/,'Marketing'],[/transport|fuel|petrol|diesel|travel/,'Transport'],[/internet|wifi|phone|broadband/,'Internet & phone'],[/\btax|licen|audit|gst/,'Taxes & licenses'],[/office|stationer/,'Office supplies'],[/material|purchase/,'Material purchase'],[/hand ?loan|credit ?card/,'Hand loan payment']];
for(const [re,c] of map)if(re.test(l))return {cat:c,extra:''};
return {cat:'Other',extra:s&&l!=='other'?s:''};
}
function finMode(raw){const l=String(raw||'').toLowerCase();return /upi|gpay|google ?pay|phone ?pe|paytm|online/.test(l)?'upi':/cash/.test(l)?'cash':/bank|neft|imps|rtgs|transfer|cheque|check|card/.test(l)?'bank':null}
function finImportStart(){
openDlg(`<h2>Import expenses from a CSV file</h2><p class="sub-line">Use a file with these columns: <b>Date, Category, Amount, Mode, Note</b>. Dates can be 05/10/2026, 05-10-2026 or 2026-10-05. Mode can be Cash, UPI or Bank. Categories like salary, e-bill, rent, interest and EMI are matched automatically. Rows already saved are skipped. In Excel, choose Save as CSV.</p><div class="dlg-actions"><button class="btn ghost" id="fiNo">Cancel</button><button class="btn ghost" id="fiTpl">Download template</button><button class="btn primary" id="fiGo">Choose CSV file</button></div>`);
$('#fiNo').onclick=closeDlg;
$('#fiTpl').onclick=()=>exportCsv('UFH-expense-import-template.csv',['Date','Category','Amount','Mode','Note'],[['2026-10-05','Rent','25000','UPI','October rent'],['2026-10-07','E-bill','8400','Cash','September bill'],['2026-10-10','Salary','12000','UPI','Ravi']]);
$('#fiGo').onclick=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='.csv,text/csv,text/plain';inp.id='finFile';inp.style.display='none';document.body.appendChild(inp);inp.onchange=async()=>{const f=inp.files[0];inp.remove();if(f)finImportPreview(await f.text())};inp.click()};
}
function finImportPreview(text){
const rows=parseCsv(text);if(rows.length<1){toast('The file is empty.',true);return}
const H=rows[0].map(x=>x.trim().toLowerCase()),has=H.some(x=>/date|amount|categor/.test(x)),idx=(re,def)=>{const i=H.findIndex(x=>re.test(x));return has?i:def};
const ci={d:idx(/date/,0),c:idx(/categor|head|type/,1),a:idx(/amount|amt|rs|value/,2),m:idx(/mode|method|paid/,3),n:idx(/note|desc|remark|detail/,4)};
const today=localDate(Date.now()),good=[],bad=[],dups=[];
rows.slice(has?1:0).forEach((r,k)=>{
const line=k+(has?2:1),d=finDate(r[ci.d]),amt=num(String(r[ci.a]||'').replace(/[₹,\s]|rs\.?/gi,'')),cm=finCat(r[ci.c]),mode=ci.m>=0?finMode(r[ci.m]):null;
if(!d){bad.push('Row '+line+': date not understood ('+(r[ci.d]||'blank')+')');return}
if(d<FIN_FROM||d>today){bad.push('Row '+line+': date '+d+' is outside the allowed range');return}
if(!(amt>0)){bad.push('Row '+line+': amount missing');return}
const note=[ci.n>=0?String(r[ci.n]||'').trim():'',cm.extra].filter(Boolean).join(' - ')||null;
const row={id:newId(),day:d,kind:'expense',category:cm.cat,amount:amt,method:mode,note};
if(F.ents.some(x=>x.kind==='expense'&&x.day===d&&Number(x.amount)===amt&&(x.category||'')===cm.cat&&(x.note||null)===note)||good.some(x=>x.day===d&&x.amount===amt&&x.category===cm.cat&&x.note===note&&false))dups.push(row);else good.push(row);
});
const sum=good.reduce((s2,x)=>s2+x.amount,0),bycat={};good.forEach(x=>{bycat[x.category]=(bycat[x.category]||0)+x.amount});
openDlg(`<h2>Import preview</h2><div class="rline"><span>Rows ready to import</span><b>${good.length}</b></div><div class="rline"><span>Total amount</span><b>${esc(money(sum))}</b></div><div class="rline"><span>Already saved (skipped)</span><b>${dups.length}</b></div><div class="rline"><span>Rows with problems (skipped)</span><b>${bad.length}</b></div>
${Object.keys(bycat).length?'<div style="margin:8px 0">'+Object.keys(bycat).sort((a,b)=>bycat[b]-bycat[a]).map(k=>`<div class="rline"><span>${esc(k)}</span><span>${esc(money(bycat[k]))}</span></div>`).join('')+'</div>':''}
${bad.length?'<p class="sub-line" style="color:var(--over)">'+bad.slice(0,6).map(esc).join('<br>')+(bad.length>6?'<br>and '+(bad.length-6)+' more':'')+'</p>':''}
<div class="dlg-actions"><button class="btn ghost" id="fpNo">Cancel</button><button class="btn primary" id="fpOk"${good.length?'':' disabled'}>Import ${good.length} expense${good.length===1?'':'s'}</button></div>`);
$('#fpNo').onclick=closeDlg;
$('#fpOk').onclick=async()=>{$('#fpOk').disabled=true;let n=0;
for(let i=0;i<good.length;i+=15){await Promise.all(good.slice(i,i+15).map(row=>B.save('fin_entries',row).then(()=>{n++}).catch(writeErr)))}
closeDlg();await finReload();toast(n+' expense'+(n===1?'':'s')+' imported.')};
}
function renderPriceHistory(){
const el=$('#priceHistory');if(!el)return;
const vs=pricingVersions().slice().reverse(),now=Date.now(),cur=pricingRawAt(now);
el.innerHTML=vs.length?vs.map(v=>{
const m=mergeSettings(v),tag=cur&&v._id===cur._id?'Current':v.effectiveFrom>now?'Scheduled':'Earlier';
const when=v.effectiveFrom===0?'Original prices':new Date(v.effectiveFrom).toLocaleString([], {day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
return `<div class="line" style="grid-template-columns:170px 1fr auto"><span>${esc(when)}</span><span style="font-size:13px;color:var(--muted)">Trampoline 1 hour ${esc(money(m.play.trampoline.Basic[60]))} \u00B7 Soft play 1 hour ${esc(money(m.play.softplay.Basic[60]))} \u00B7 Socks M ${esc(money(m.sockPrices.M))} \u00B7 Basic card ${esc(money(m.cardPrices.Basic))} \u00B7 Premium card ${esc(money(m.cardPrices.Premium))}</span><b>${tag}${v.by?' \u00B7 '+esc(v.by):''}</b></div>`;
}).join(''):'<p class="hint" style="margin:0">No price changes saved yet. The numbers in the table above are the starting examples.</p>';
}
$('#priceTables').addEventListener('change',e=>{
const a=e.target.dataset&&e.target.dataset.same;if(!a)return;
const tr=$(`[data-row="${a}:Premium"]`);if(tr)tr.hidden=e.target.checked;
});
$('#saveSet').addEventListener('click',()=>{
if(!isAdmin())return;
const n=mergeSettings(null);
['bizAddress','bizPhone','bizGst','waText'].forEach(k=>{n[k]=settings[k]});
n.name=$('#sName').value.trim()||DEFAULTS.name;n.currency=$('#sCur').value.trim()||DEFAULTS.currency;
n.sockPrices={S:num($('#sockS').value),M:num($('#sockM').value),L:num($('#sockL').value)};
n.cardPrices={Basic:num($('#cardBasic').value),Premium:num($('#cardPremium').value)};
n.remindEvery=Math.min(30,Math.max(1,Math.round(Number($('#sRemind').value))||2));
n.warnMin=Math.min(30,Math.max(1,Math.round(Number($('#sWarn').value))||5));
AREA_KEYS.forEach(a=>{
const same=$(`[data-same="${a}"]`).checked;n.play[a].same=same;
$$(`#priceTables input[data-a="${a}"]`).forEach(i=>{n.play[a][i.dataset.c][i.dataset.m]=num(i.value)});
if(same)DURS.forEach(d=>{n.play[a].Premium[d.min]=n.play[a].Basic[d.min]});
});
const pr={sockPrices:n.sockPrices,cardPrices:n.cardPrices,play:n.play};
const prevPr={sockPrices:settings.sockPrices,cardPrices:settings.cardPrices,play:settings.play};
const changed=JSON.stringify(pr)!==JSON.stringify(prevPr);
let eff=$('#sEffective').value?new Date($('#sEffective').value).getTime():Date.now();
if(!eff)eff=Date.now();
const now=Date.now(),pub={name:n.name,currency:n.currency,remindEvery:n.remindEvery,warnMin:n.warnMin,bizAddress:n.bizAddress,bizPhone:n.bizPhone,bizGst:n.bizGst,waText:n.waText};
if(!changed||eff<=now+1500)settings=n;else settings=Object.assign({},settings,pub);
applySettings();renderSettings();renderAll();
const jobs=[B.saveSettings(pub)];
if(changed){
const first=!pricingVersions().length;   // the very first change: keep the previous prices as the "original" version for everything made before
const orig=first?B.savePricingVersion(Object.assign({effectiveFrom:0,by:'original prices'},prevPr),{skipMain:true}):Promise.resolve();
jobs.push(orig.then(()=>B.savePricingVersion(Object.assign({effectiveFrom:Math.max(eff,now),by:me.name,savedAt:now},pr))));
}
Promise.all(jobs).then(()=>toast(!changed?'Settings saved.':eff>now+60000?'Saved. The new prices start on '+new Date(eff).toLocaleString([], {day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+'. Entries already saved keep their old prices.':'Saved. The new prices apply from now. Entries already saved keep their old prices.')).catch(writeErr);
});
$('#testBeep').addEventListener('click',()=>{if(!soundOn)toast('Sound is switched off at the top of the page.',true);beep()});
function applySettings(){$('#bizName').textContent=settings.name;document.title=settings.name+' \u00B7 Guest Tracker'}
function renderCounts(){
const now=Date.now(),act=sessions.filter(s=>s.status==='active');
$('#nDash').textContent=act.filter(s=>!isOver(s,now)).length;
const o=act.filter(s=>isOver(s,now)).length;$('#nOver').textContent=o;$('#nOver').classList.toggle('hot',o>0);
$('#nCompleted').textContent=sessions.filter(s=>s.status==='completed').length;
$('#nCancelled').textContent=sessions.filter(s=>s.status==='cancelled').length;
$('#nHistory').textContent=sessions.length;
}
function renderAll(){
if(!appReady)return;
setTimeout(tick,0);
renderQuick();
renderBookBar();updExpBtn();skMaybe();
renderWa();
$('#todayLine').textContent=(me?'Guest tracker':'Live view')+' \u00B7 '+new Date().toLocaleDateString([], {weekday:'long',day:'numeric',month:'long'});
renderCounts();
if(tab==='dash')renderDash();
else if(tab==='over')renderOver();
else if(tab==='customers')renderCustomers();
else if(tab==='stats')renderStats();
else if(tab==='team')renderTeam();
else if(tab==='wallets')renderWallets();
else if(tab==='bookings')renderBookings();
else if(tab==='stock'){renderStock();if(Date.now()-skLast>3000){skLast=Date.now();skLoad()}}
else if(tab==='report')renderReport();
else if(tab in REC_TABS)renderRecords();
updateOutBar();
runReminders(Date.now());
}
function switchTab(t){
if(ADMIN_TABS.includes(t)&&!isAdmin())t='dash';
tab=t;
$$('#tabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.tab===t)));
const isRec=t in REC_TABS;
['dash','over','customers','stats','team','settings','wallets','report','bookings','stock'].forEach(v=>{$('#view-'+v).hidden=t!==v});
$('#view-records').hidden=!isRec;
if(t==='dash')buildBar('#dashFilters',FS.dash,baseKeys(),renderDash,true,false);
if(isRec){const keys=baseKeys();if(t==='history')keys.push('status');buildBar('#recFilters',FS[t],keys,renderRecords,true,true)}
if(t==='stats')buildBar('#statFilters',FS.stats,baseKeys(),renderStats,false,true);
if(t==='settings')renderSettings();
renderAll();
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)switchTab(b.dataset.tab)});
$('#waBar').addEventListener('click',e=>{
const b=e.target.closest('[data-wa]'),it=e.target.closest('.wa-item');if(!b||!it||!canWrite())return;
const id=it.dataset.id,s=getS(id);if(!s)return;
if(b.dataset.wa==='send'){
const m=Math.max(1,Math.ceil((endOf(s)-Date.now())/60000));
const msg=String(settings.waText||'').split('{name}').join(s.name).split('{mins}').join(String(m)).split('{time}').join(clockStr(endOf(s)));
window.open('https://wa.me/'+waDigits(contacts[id])+'?text='+encodeURIComponent(msg),'_blank','noopener');
}
B.saveContact(id,{waSent:Date.now()}).catch(writeErr);
});
$('#quickBar').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b||!canWrite())return;openEntry(getDrafts().filter(d=>d&&AREAS[d.area])[+b.dataset.q])});

/* ===== Release 4: bookings, bulk check-out, undo, quick expense ===== */
function oselChange(e){const c=e.target.closest('[data-osel]');if(!c)return;if(c.checked)outSel.add(c.dataset.osel);else outSel.delete(c.dataset.osel);updateOutBar()}
$('#guests').addEventListener('change',oselChange);$('#overGuests').addEventListener('change',oselChange);
function updateOutBar(){
const bar=$('#outBar');if(!bar)return;
const act=sessions.filter(s=>s.status==='active');
Array.from(outSel).forEach(id=>{const s=getS(id);if(!s||s.status!=='active')outSel.delete(id)});
bar.hidden=!(me&&(tab==='dash'||tab==='over')&&act.length);
$('#outCount').textContent=outSel.size?outSel.size+' selected':'Tick guests to check them out together';
$('#outDo').disabled=!outSel.size;$('#outClear').hidden=!outSel.size;
}
$('#outAll').addEventListener('click',()=>{sessions.filter(s=>s.status==='active').forEach(s=>outSel.add(s.id));renderAll()});
$('#outOver').addEventListener('click',()=>{overdueList(Date.now()).forEach(s=>outSel.add(s.id));renderAll()});
$('#outClear').addEventListener('click',()=>{outSel.clear();renderAll()});
$('#outDo').addEventListener('click',()=>{
if(!canWrite())return;
const list=Array.from(outSel).map(getS).filter(s=>s&&s.status==='active');if(!list.length)return;
const now=Date.now();
openDlg(`<h2>Check out ${list.length} participant${list.length>1?'s':''}?</h2><div style="max-height:40vh;overflow:auto;margin:8px 0">${list.map(s=>{const rem=Math.round((endOf(s)-now)/1000);return `<div class="rline"><span>${esc(s.name)} (${esc(ticketStr(s.ticket))})</span><span>${rem>0?esc(fmtMin(Math.ceil(rem/60)))+' left':'Time up'}</span></div>`}).join('')}</div><p class="sub-line">They will move to Completed. Payments are not changed.</p><div class="dlg-actions"><button class="btn ghost" id="boNo">Cancel</button><button class="btn primary" id="boOk">Check out all</button></div>`);
$('#boNo').onclick=closeDlg;
$('#boOk').onclick=async()=>{const t=Date.now();closeDlg();let n=0;
await Promise.all(list.map(s=>B.patchGuest(s.id,Object.assign({status:'completed',endedAt:t,outBy:me.name},s.pausedAt?{pausedAt:null,pausedMs:(s.pausedMs||0)+(t-s.pausedAt)}:{})).then(()=>{n++}).catch(writeErr)));
outSel.clear();toast(n+' participant'+(n===1?'':'s')+' checked out.')};
});
function openUndo(id){
const s=getS(id);if(!s||!canWrite()||s.status!=='completed')return;
openDlg(`<h2>Undo check-out for ${esc(s.name)}?</h2><p class="sub-line">They go back to Playing. The time since check-out is not counted against them.</p><div class="dlg-actions"><button class="btn ghost" id="uNo">Cancel</button><button class="btn primary" id="uOk">Undo check-out</button></div>`);
$('#uNo').onclick=closeDlg;
$('#uOk').onclick=()=>{const t=Date.now();B.patchGuest(id,{status:'active',endedAt:null,pausedMs:(s.pausedMs||0)+Math.max(0,t-(s.endedAt||t))}).catch(writeErr);closeDlg();toast(s.name+' is back on the dashboard.')};
}
/* bookings */
const BK_AREAS=[['trampoline','Trampoline'],['softplay','Soft play']];
const bkLabel=b=>AREAS[b.area]?AREAS[b.area].label:b.area;
function bkClock(t){if(!t)return 'Time not set';const a=String(t).split(':');const d=new Date();d.setHours(+a[0]||0,+a[1]||0,0,0);return clockStr(d.getTime())}
function bkDayLabel(d){const t=localDate(Date.now());if(d===t)return 'Today';if(d===localDate(Date.now()+864e5))return 'Tomorrow';if(d<t)return 'Earlier (not checked in)';const a=d.split('-');return new Date(+a[0],+a[1]-1,+a[2]).toLocaleDateString([], {weekday:'long',day:'numeric',month:'short'})}
const bkOpen=()=>bookings.filter(b=>b.status==='booked').sort((a,b)=>(a.visit_date+(a.visit_time||'')).localeCompare(b.visit_date+(b.visit_time||'')));
function bkForm(b){
if(!canWrite())return;
const today=localDate(Date.now()),max=localDate(Date.now()+30*864e5);
askForm(b?'Edit booking':'New booking',[
{k:'name',label:'Customer name',value:b?b.name:''},
{k:'phone',label:'Phone',type:'tel',value:b?b.phone:''},
{k:'date',label:'Visit date (up to 30 days ahead)',type:'date',min:today,max:max,value:b?b.visit_date:today},
{k:'time',label:'Expected time',type:'time',value:b?b.visit_time:''},
{k:'area',label:'Play area',type:'select',opts:BK_AREAS,value:b?b.area:'trampoline'},
{k:'min',label:'Time',type:'select',opts:[['30','30 min'],['60','1 hour'],['120','2 hours']],value:b?String(b.minutes):'60'},
{k:'socks',label:'Socks',type:'select',opts:SOCKS.map(x=>[x,x]),value:b?b.socks:'No socks'},
{k:'ctype',label:'Customer',type:'select',opts:[['new','New customer'],['existing','Existing customer']],value:b?b.ctype:'new'},
{k:'remark',label:'Remark (optional)',value:b?b.remark:''}],b?'Save changes':'Save booking',async v=>{
if(!v.name.trim()){toast('Enter the customer name.',true);return false}
if(!v.date){toast('Choose the visit date.',true);return false}
if(!(b&&v.date===b.visit_date)&&(v.date<today||v.date>max)){toast('The visit date must be between today and 30 days ahead.',true);return false}
const row={id:b?b.id:uid(),visit_date:v.date,visit_time:v.time||'',name:v.name.trim(),phone:v.phone.trim(),area:v.area,minutes:+v.min,socks:v.socks,ctype:v.ctype,remark:v.remark.trim(),status:'booked'};
if(!b)row.created_by=me.name;
await B.save('bookings',row);
toast('Booking saved for '+bkDayLabel(row.visit_date)+(row.visit_time?' at '+bkClock(row.visit_time):'')+'.')});
}
function bkCheckIn(b){if(!canWrite()||!b)return;if(tab!=='dash')switchTab('dash');openEntry({area:b.area,min:b.minutes,socks:b.socks,ctype:b.ctype,card:'Basic',name:b.name,phone:b.phone,remark:b.remark,bookingId:b.id})}
const webClock=t=>{const d=new Date();d.setHours(Math.floor((+t||0)/60),(+t||0)%60,0,0);return clockStr(d.getTime())};
function bkItems(){
const pad=n=>String(n).padStart(2,'0');
const m=bookings.filter(b=>b.status==='booked').map(b=>({k:'m',b,date:b.visit_date,tm:b.visit_time||'99:99'}));
const w=webBk.filter(x=>x.st==='confirmed'&&!x.tracker_in).map(x=>({k:'w',w:x,date:x.date,tm:pad(Math.floor((+x.t||0)/60))+':'+pad((+x.t||0)%60)}));
return m.concat(w).sort((a,b)=>(a.date+a.tm).localeCompare(b.date+b.tm));
}
function renderBookings(){
const list=bkItems(),box=$('#bkList');
if(!list.length){box.innerHTML='<div class="empty"><strong>No bookings yet</strong>Website bookings appear here automatically. Tap + New booking to add one by hand.</div>';return}
const today=localDate(Date.now());let h='',cur='';
list.forEach(it=>{const key=it.date<today?'past':it.date;
if(key!==cur){cur=key;h+=`<h3 class="sec-sub" style="margin:14px 0 6px">${esc(bkDayLabel(it.date))}${it.date>=today?' <small style="color:var(--muted)">'+esc(it.date)+'</small>':''}</h3>`}
if(it.k==='m'){const b=it.b;
h+=`<div class="rline" data-id="${esc(b.id)}"><span><b>${esc(bkClock(b.visit_time))}</b> \u00B7 ${esc(b.name)}${b.phone?' \u00B7 '+esc(b.phone):''}<br><small>${esc(bkLabel(b))} \u00B7 ${esc(fmtMin(b.minutes))} \u00B7 Socks: ${esc(b.socks)} \u00B7 ${b.ctype==='new'?'New':'Existing'}${b.remark?' \u00B7 \u201C'+esc(b.remark)+'\u201D':''}</small></span><span>${b.visit_date<=today?'<button class="mini go" data-bk="in">Check in</button> ':''}<button class="mini" data-bk="edit">Edit</button> <button class="mini bad" data-bk="cancel">Cancel</button></span></div>`}
else{const w=it.w,n=Array.isArray(w.vis)&&w.vis.length?w.vis.length:1;
h+=`<div class="rline" data-wid="${esc(w.id)}"><span><b>${esc(webClock(w.t))}</b> \u00B7 ${esc(w.name)}${w.phone?' \u00B7 '+esc(w.phone):''} <b style="color:#0a8f5b;font-size:11px">WEBSITE</b><br><small>${esc(w.code)} \u00B7 ${n} visitor${n>1?'s':''} \u00B7 ${esc(fmtMin(w.dur))} \u00B7 ${w.pay==='success'?'Paid online '+esc(money(num(w.amt))):'Payment '+esc(String(w.pay))}${w.coupon?' \u00B7 coupon '+esc(w.coupon):''}</small></span><span>${w.date<=today?'<button class="mini go" data-bk="win">Check in</button>':''}</span></div>`}
});
box.innerHTML=h;
}
function renderBookBar(){
const bar=$('#bookBar');if(!bar)return;
const today=localDate(Date.now()),td=me?bkItems().filter(it=>it.date<=today):[];
const nb=$('#nBook');if(nb)nb.textContent=td.length;
if(!td.length){bar.hidden=true;bar.innerHTML='';return}
bar.hidden=false;
const lab=it=>it.k==='m'?`<button type="button" data-bid="${esc(it.b.id)}">${esc(bkClock(it.b.visit_time))} \u00B7 ${esc(it.b.name)} \u00B7 ${esc(bkLabel(it.b))} ${esc(fmtMin(it.b.minutes))}</button>`:`<button type="button" data-wid="${esc(it.w.id)}">${esc(webClock(it.w.t))} \u00B7 ${esc(it.w.name)} \u00B7 Website \u00B7 ${(Array.isArray(it.w.vis)&&it.w.vis.length)||1} visitor(s)</button>`;
bar.innerHTML='<span class="qlbl">Bookings today, tap to check in:</span>'+td.slice(0,8).map(lab).join('')+(td.length>8?`<span class="qlbl">+${td.length-8} more under Bookings</span>`:'');
}
/* website bookings: one tap check-in */
const sockOf=s=>/^s/i.test(s||'')?'S':/^m/i.test(s||'')?'M':/^l/i.test(s||'')?'L':'No socks';
function webPlan(w,now){
const min=Number(w.dur)||60,off=activeOffers().find(o=>o.needId)||null,P=pricesAt(now);
const vis=Array.isArray(w.vis)&&w.vis.length?w.vis:[{n:w.name}];
const rows=vis.map((v,i)=>{
const area=v.z==='s'?'softplay':'trampoline';
const e={area,card:i===0&&String(w.card||'').toLowerCase()==='premium'?'Premium':'Basic',ctype:w.type==='new'?'new':'existing',socks:sockOf(v.sock),bday:false,players:1};
const useOff=!!(v.stu&&off&&offerOk(off,now,area,min).ok);
const dc=useOff?{t:'pct',v:Number(off.pct)||0}:{t:'none',v:0};
return {v,e,area,dc,off:useOff?off:null,stuMiss:!!v.stu&&!useOff,b:calcBill(e,min,dc,P),name:(String(v.n||'').trim()||'Visitor '+(i+1)),u:0};
});
const all=rows.reduce((s,r)=>s+r.b.total,0),R=w.pay==='success'?Math.max(0,num(w.amt)):0;
if(all>0&&R>0){const cap=Math.min(R,all);let used=0;rows.forEach((r,i)=>{const share=i===rows.length-1?cap-used:Math.floor(cap*r.b.total/all);r.u=Math.max(0,Math.min(r.b.total,share));used+=r.u})}
return {rows,all,R,min};
}
function openWebIn(w){
if(!canWrite()||!w||w.tracker_in)return;
const now=Date.now(),pl=webPlan(w,now),diff=pl.R>0&&Math.abs(pl.R-pl.all)>0.5,stuN=pl.rows.filter(r=>r.off).length;
openDlg(`<h2>Check in website booking ${esc(w.code)}</h2><p class="sub-line">${esc(w.name)}${w.phone?' \u00B7 '+esc(w.phone):''} \u00B7 booked ${esc(webClock(w.t))} \u00B7 ${esc(fmtMin(pl.min))}</p>
<div style="max-height:36vh;overflow:auto;margin:8px 0">${pl.rows.map(r=>`<div class="rline"><span><b>${esc(r.name)}</b> \u00B7 ${esc(AREAS[r.area].label)} \u00B7 Socks: ${esc(r.e.socks)}${r.v.a!=null?' \u00B7 age '+esc(r.v.a):''}${r.v.w?' \u00B7 '+esc(r.v.w)+' kg':''}${r.off?' \u00B7 <b>Student offer</b>':''}${r.stuMiss?' \u00B7 student offer not valid now':''}</span><span>${esc(money(r.b.total))}</span></div>`).join('')}</div>
<div class="rline"><b>Bill total</b><b>${esc(money(pl.all))}</b></div><div class="rline"><span>Paid online (website)</span><span>${pl.R>0?esc(money(pl.R)):'Not paid'}</span></div>
${diff?`<p class="hintline">The website amount differs from the tracker bill. ${pl.R<pl.all?'The balance of '+esc(money(pl.all-pl.R))+' stays Pending.':'The extra '+esc(money(pl.R-pl.all))+' is not recorded.'}</p>`:''}
${stuN?'<label class="check"><input type="checkbox" id="wIdSeen"><span>I have checked the student ID cards</span></label>':''}
<div class="dlg-actions"><button class="btn ghost" id="wNo">Cancel</button><button class="btn primary" id="wOk">Check in all (${pl.rows.length})</button></div>`);
$('#wNo').onclick=closeDlg;
$('#wOk').onclick=async()=>{
if(stuN&&!$('#wIdSeen').checked){toast('Tick "I have checked the student ID cards".',true);return}
$('#wOk').disabled=true;
try{await B.markWeb(w.code,{tracker_in:now,tracker_by:me.name})}
catch(e){closeDlg();toast(e.code==='already'?'This booking was already checked in.':'Could not check in this booking.',true);return}
const t0=nextTicket(0);
pl.rows.forEach((r,i)=>{
const full=r.b.total<=0||r.u>=r.b.total-0.005;
commitGuest({area:r.area,name:r.name,phone:w.phone||'',players:1,ctype:r.e.ctype,card:r.e.card,bday:false,socks:r.e.socks,
remark:['Web '+w.code,r.v.a!=null?'age '+r.v.a:'',r.v.w?r.v.w+' kg':'',r.v.stu?'student':'',w.coupon?'coupon '+w.coupon:''].filter(Boolean).join(' \u00B7 '),
min:pl.min,discType:r.dc.t,discVal:r.dc.v,offer:r.off?r.off.name:undefined,wa:false,paid:full,payMethod:'upi',
cashAmt:full||r.u<=0?undefined:0,upiAmt:full||r.u<=0?undefined:r.u},t0+i,now);
});
closeDlg();toast(pl.rows.length+' visitor'+(pl.rows.length>1?'s':'')+' checked in from website booking '+w.code+'.');
if(tab!=='dash'&&tab!=='over')switchTab('dash');
};
}
$('#bookBar').addEventListener('click',e=>{const b=e.target.closest('[data-bid]'),w=e.target.closest('[data-wid]');if(b)bkCheckIn(bookings.find(x=>x.id===b.dataset.bid));else if(w)openWebIn(webBk.find(x=>x.id===w.dataset.wid))});
$('#bkNew').addEventListener('click',()=>bkForm(null));
$('#bkList').addEventListener('click',e=>{
const bt=e.target.closest('[data-bk]');if(!bt||!canWrite())return;
const wr=bt.closest('[data-wid]');if(wr){openWebIn(webBk.find(x=>x.id===wr.dataset.wid));return}
const b=bookings.find(x=>x.id===bt.closest('[data-id]').dataset.id);if(!b)return;
if(bt.dataset.bk==='in')bkCheckIn(b);
else if(bt.dataset.bk==='edit')bkForm(b);
else{openDlg(`<h2>Cancel booking for ${esc(b.name)}?</h2><p class="sub-line">${esc(bkDayLabel(b.visit_date))} \u00B7 ${esc(bkClock(b.visit_time))}</p><div class="dlg-actions"><button class="btn ghost" id="kNo">Keep booking</button><button class="btn primary" id="kOk">Cancel booking</button></div>`);
$('#kNo').onclick=closeDlg;$('#kOk').onclick=()=>{B.patchBooking(b.id,{status:'cancelled'}).catch(writeErr);closeDlg();toast('Booking cancelled.')}}
});
/* quick expense (owner only, saved to Finance) */
const EXP_CATS=FIN_EXP_CATS;
function updExpBtn(){const b=$('#expBtn');if(b)b.hidden=!finIsOwner()}
$('#expBtn').addEventListener('click',()=>{
if(!finIsOwner())return;
const today=localDate(Date.now());
askForm('Add expense',[{k:'amt',label:'Amount (\u20B9)',type:'number',min:1,step:1},{k:'cat',label:'Category',type:'select',opts:EXP_CATS.map(c=>[c,c]),value:'Other'},{k:'mode',label:'Paid by',type:'select',opts:FIN_MODES,value:'cash'},{k:'note',label:'Note (optional)'},{k:'date',label:'Date',type:'date',value:today,max:today}],'Save expense',async v=>{
if(num(v.amt)<=0){toast('Enter the amount.',true);return false}
const d=v.date||today;if(d<FIN_FROM){toast('Dates before January 2025 are not accepted.',true);return false}
await B.save('fin_entries',{id:newId(),day:d,kind:'expense',category:v.cat,method:v.mode,amount:num(v.amt),note:v.note.trim()||null});
toast('Expense of '+money(num(v.amt))+' saved ('+v.cat+').')},'Saved to Finance. Only the owner can see it.');
});

/* ===== Release 7: socks inventory and finance dashboard ===== */
const SOCK_NAME={S:'Small (up to 5 yrs)',M:'Medium (up to 12 yrs)',L:'Large (above 12 yrs)'};
const SOCK_SHORT={S:'Small',M:'Medium',L:'Large'};
let sockLv=[],sockTx=[],skLast=0,skSig=-1;
async function skLoad(){
if(!me)return;
try{sockLv=await B.rpcRows('sock_levels',{})}catch(e){sockLv=[]}
if(isAdmin()){try{sockTx=(await B.rows('sock_tx',{})).sort((a,b)=>b.at-a.at)}catch(e){sockTx=[]}}
renderStockBar();if(tab==='stock')renderStock();
}
function skMaybe(){
if(!me)return;
const sig=sessions.length,now=Date.now();
if(now-skLast>60000||(sig!==skSig&&now-skLast>5000)){skLast=now;skSig=sig;skLoad()}
}
const skLow=()=>sockLv.filter(r=>r.stock!=null&&r.stock<=(r.min_level==null?20:r.min_level));
function renderStockBar(){
const bar=$('#stockBar'),nb=$('#nStock'),low=skLow();
if(nb){nb.textContent=low.length;nb.hidden=!low.length}
if(!bar)return;
if(!me||!low.length){bar.hidden=true;bar.innerHTML='';return}
bar.hidden=false;
bar.innerHTML='<span class="qlbl" style="color:var(--over)">Low socks stock:</span>'+low.map(r=>`<span class="qlbl"><b>${esc(SOCK_SHORT[r.size])}</b> ${r.stock<=0?'out of stock':r.stock+' left'}</span>`).join('');
}
function renderStock(){
const box=$('#skCards'),hist=$('#skHist');if(!box)return;
if(!sockLv.length){box.innerHTML='<div class="empty"><strong>Loading stock...</strong></div>';hist.innerHTML='';return}
box.innerHTML='<div class="kpis">'+['S','M','L'].map(sz=>{
const r=sockLv.find(x=>x.size===sz)||{size:sz,stock:null,min_level:20,sold:0,sold_today:0,sold_14d:0},min=r.min_level==null?20:r.min_level;
const avg=(r.sold_14d||0)/14,days=r.stock!=null&&avg>0?Math.floor(Math.max(r.stock,0)/avg):null;
const low=r.stock!=null&&r.stock<=min;
const val=isAdmin()&&r.stock!=null&&r.last_cost!=null?Math.max(r.stock,0)*Number(r.last_cost):null;
return `<div class="kpi"><small>${esc(SOCK_NAME[sz])}</small><b style="${low?'color:var(--over)':''}">${r.stock==null?'Not counted':esc(String(r.stock))}</b>${r.stock==null?'<small>Set the stock count to start tracking</small>':`<small>${low?'<span class="lowbal">'+(r.stock<=0?'Out of stock':'Low stock')+'</span> \u00B7 ':''}alert at ${min} \u00B7 sold today ${r.sold_today||0}</small><small>Average ${avg.toFixed(1)} a day (14 days)${days!=null?' \u00B7 about '+days+' day'+(days===1?'':'s')+' left':''}</small>`}${val!=null?`<small>Value at last cost: ${esc(money(Math.round(val)))} (cost ${esc(money(Number(r.last_cost)))} a pair)</small>`:''}</div>`}).join('')+'</div>';
if(!isAdmin()){hist.innerHTML='';return}
hist.innerHTML=`<h3 class="sec-sub" style="margin:16px 0 6px">Stock history</h3>${sockTx.length?sockTx.slice(0,40).map(x=>`<div class="rline"><span>${esc(new Date(+x.at).toLocaleString([], {day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))} \u00B7 <b>${esc(SOCK_SHORT[x.size])}</b> \u00B7 ${x.kind==='opening'?'Stock count':x.kind==='purchase'?'Purchased':'Adjustment'} \u00B7 ${x.kind==='opening'?esc(String(x.qty)):(x.qty>0?'+':'')+esc(String(x.qty))}${x.kind==='purchase'&&Number(x.cost)>0?' \u00B7 cost '+esc(money(Number(x.cost))):''}${x.note?' \u00B7 '+esc(x.note):''}${x.by_name?' \u00B7 '+esc(x.by_name):''}</span><button class="mini bad" data-sk="del" data-id="${esc(x.id)}" type="button">Remove</button></div>`).join(''):'<p class="hint">No stock movements recorded yet. Set the stock count first.</p>'}`;
}
const skSizes=[['S','Small'],['M','Medium'],['L','Large']];
function skGuard(){if(!isAdmin()){toast('Only admin can change stock.',true);return false}return true}
$('#skCount').addEventListener('click',()=>{if(!skGuard())return;
askForm('Set stock count',[{k:'size',label:'Size',type:'select',opts:skSizes,value:'M'},{k:'qty',label:'Pairs counted in stock now',type:'number',min:0,step:1}],'Save count',async v=>{
const q=parseInt(v.qty,10);if(!(q>=0)){toast('Enter the number of pairs.',true);return false}
await B.skAdd({id:crypto.randomUUID(),at:Date.now(),size:v.size,kind:'opening',qty:q,cost:0,note:'Stock count',by_name:me.name});
await skLoad();toast(SOCK_SHORT[v.size]+' stock set to '+q+' pairs. Sales are deducted from now on.')},'This sets the starting point for this size. Sales after this moment reduce the stock automatically.');
});
$('#skAdd').addEventListener('click',()=>{if(!skGuard())return;
const fields=[{k:'size',label:'Size',type:'select',opts:skSizes,value:'M'},{k:'qty',label:'Pairs received',type:'number',min:1,step:1},{k:'cost',label:'Total cost paid (\u20B9)',type:'number',min:0,step:1,value:0},{k:'note',label:'Supplier or note (optional)'}];
if(finIsOwner()){fields.push({k:'exp',label:'Record the cost as an expense in Finance',type:'select',opts:[['yes','Yes'],['no','No']],value:'yes'},{k:'mode',label:'Paid by',type:'select',opts:FIN_MODES,value:'cash'})}
askForm('Add stock',fields,'Save stock',async v=>{
const q=parseInt(v.qty,10),c=Math.max(0,num(v.cost));if(!(q>0)){toast('Enter the pairs received.',true);return false}
await B.skAdd({id:crypto.randomUUID(),at:Date.now(),size:v.size,kind:'purchase',qty:q,cost:c,note:(v.note||'').trim()||null,by_name:me.name});
if(finIsOwner()&&v.exp==='yes'&&c>0){await B.save('fin_entries',{id:newId(),day:localDate(Date.now()),kind:'expense',category:'Material purchase',amount:c,method:v.mode,note:'Socks '+SOCK_SHORT[v.size]+' x'+q}).catch(writeErr)}
await skLoad();toast(q+' pairs of '+SOCK_SHORT[v.size]+' socks added.')});
});
$('#skAdj').addEventListener('click',()=>{if(!skGuard())return;
askForm('Adjust stock',[{k:'size',label:'Size',type:'select',opts:skSizes,value:'M'},{k:'qty',label:'Pairs to add (+) or remove (-)',type:'number',step:1},{k:'why',label:'Reason',type:'select',opts:[['Damaged','Damaged'],['Lost','Lost'],['Given free','Given free'],['Correction','Correction'],['Other','Other']],value:'Damaged'},{k:'note',label:'Note (optional)'}],'Save adjustment',async v=>{
const q=parseInt(v.qty,10);if(!q){toast('Enter a number other than zero.',true);return false}
await B.skAdd({id:crypto.randomUUID(),at:Date.now(),size:v.size,kind:'adjust',qty:q,cost:0,note:v.why+((v.note||'').trim()?': '+v.note.trim():''),by_name:me.name});
await skLoad();toast('Stock adjusted by '+(q>0?'+':'')+q+'.')});
});
$('#skMin').addEventListener('click',()=>{if(!skGuard())return;
const g=sz=>{const r=sockLv.find(x=>x.size===sz);return r&&r.min_level!=null?r.min_level:20};
askForm('Low-stock alert levels',[{k:'S',label:'Small: alert when stock is at or below',type:'number',min:0,step:1,value:g('S')},{k:'M',label:'Medium: alert at or below',type:'number',min:0,step:1,value:g('M')},{k:'L',label:'Large: alert at or below',type:'number',min:0,step:1,value:g('L')}],'Save levels',async v=>{
await B.skCfg(['S','M','L'].map(sz=>({size:sz,min_level:Math.max(0,parseInt(v[sz],10)||0)})));await skLoad();toast('Alert levels saved.')});
});
$('#skHist').addEventListener('click',e=>{const b=e.target.closest('[data-sk=del]');if(!b||!skGuard())return;
openDlg('<h2>Remove this stock entry?</h2><p class="sub-line">The stock count changes back as if it was never recorded.</p><div class="dlg-actions"><button class="btn ghost" id="skNo">Keep</button><button class="btn primary" id="skYes">Remove</button></div>');
$('#skNo').onclick=closeDlg;$('#skYes').onclick=async()=>{closeDlg();try{await B.del('sock_tx',{id:b.dataset.id})}catch(e){writeErr(e)}await skLoad();toast('Entry removed.')};
});
/* finance dashboard */
const shortMoney=v=>{v=Math.abs(v)<1e-9?0:v;return v>=100000?(v/100000).toFixed(v%100000?1:0).replace(/\.0$/,'')+'L':v>=1000?(v/1000).toFixed(v%1000?1:0).replace(/\.0$/,'')+'k':String(Math.round(v))};
function niceMax(m){const p=Math.pow(10,Math.floor(Math.log10(m))),f=m/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function svgChart(labels,series,o){
o=o||{};const W=640,H=o.h||200,pl=40,pb=20,pt=8,pr=6,iw=W-pl-pr,ih=H-pt-pb,n=labels.length;
const mx=niceMax(Math.max(1,...series.flatMap(s=>s.data))),gw=iw/n,bw=Math.max(2,Math.min(28,(gw*.8)/series.length));
let g='';for(let i=0;i<=4;i++){const y=pt+ih-ih*i/4;g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".13"/><text x="${pl-4}" y="${y+3}" text-anchor="end" font-size="9" fill="currentColor" opacity=".65">${shortMoney(mx*i/4)}</text>`}
const step=n>16?Math.ceil(n/12):1;
labels.forEach((lb,i)=>{const cx=pl+gw*i+gw/2;
series.forEach((s,k)=>{const v=s.data[i]||0,h=ih*v/mx,x=cx-(series.length*bw)/2+k*bw;g+=`<rect x="${x.toFixed(1)}" y="${(pt+ih-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h,0).toFixed(1)}" rx="1.5" fill="${s.color}"><title>${esc(lb)} \u00B7 ${esc(s.name)} \u00B7 ${esc(money(v))}</title></rect>`});
if(i%step===0)g+=`<text x="${cx.toFixed(1)}" y="${H-5}" text-anchor="middle" font-size="9" fill="currentColor" opacity=".7">${esc(lb)}</text>`});
const leg=series.length>1?'<div class="legend">'+series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')+'</div>':'';
return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label||'Chart')}">${g}</svg>${leg}`;
}
function finMT(mm){
const inc=F.inc.filter(r=>r.day.slice(0,7)===mm),park=fsum(inc,r=>Number(r.bills_cash)+Number(r.bills_upi)),top=fsum(inc,r=>Number(r.topup_cash)+Number(r.topup_upi));
const mi=F.ents.filter(x=>x.kind==='income'&&x.day.slice(0,7)===mm),other=fsum(mi,x=>Number(x.amount));
const exE=F.ents.filter(x=>x.kind==='expense'&&x.day.slice(0,7)===mm),exS=F.pays.filter(p=>p.paid_on.slice(0,7)===mm),exL=F.lpays.filter(p=>p.paid_on.slice(0,7)===mm);
const e1=fsum(exE,x=>Number(x.amount)),e2=fsum(exS,x=>Number(x.amount)),e3=fsum(exL,x=>Number(x.amount));
const vis=(F.vis||[]).filter(r=>r.day.slice(0,7)===mm),income=park+top+other,expenses=e1+e2+e3;
return {inc,mi,park,top,other,income,expenses,profit:income-expenses,exE,exS,exL,e1,e2,e3,vis,visitors:fsum(vis,r=>Number(r.n))};
}
const pctD=(a,b)=>b>0?Math.round((a-b)*100/b):null;
function dtag(a,b,goodUp){const p=pctD(a,b);if(p==null)return '<small>no earlier data</small>';const good=goodUp?p>=0:p<=0;return `<small style="color:${good?'#0a8f5b':'var(--over)'}">${p>=0?'\u25B2':'\u25BC'} ${Math.abs(p)}% vs last month</small>`}
function finDashBody(m){
const cur=finMT(m),pa=m.split('-'),pm=(()=>{const d=new Date(+pa[0],+pa[1]-2,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')})(),prev=finMT(pm);
const nd=dim(m),days=[];for(let d=1;d<=nd;d++)days.push(m+'-'+String(d).padStart(2,'0'));
const dayInc=days.map(d=>fsum(F.inc.filter(r=>r.day===d),r=>Number(r.bills_cash)+Number(r.bills_upi)+Number(r.topup_cash)+Number(r.topup_upi))+fsum(F.ents.filter(x=>x.kind==='income'&&x.day===d),x=>Number(x.amount)));
const dayExp=days.map(d=>fsum(F.ents.filter(x=>x.kind==='expense'&&x.day===d),x=>Number(x.amount))+fsum(F.pays.filter(p=>p.paid_on===d),x=>Number(x.amount))+fsum(F.lpays.filter(p=>p.paid_on===d),x=>Number(x.amount)));
const margin=cur.income>0?Math.round(cur.profit*100/cur.income):null,activeDays=dayInc.filter(v=>v>0).length;
const bestI=dayInc.indexOf(Math.max(...dayInc)),perV=cur.visitors>0?cur.park/cur.visitors:null;
const kpi=(t,v,s)=>`<div class="kpi"><small>${t}</small><b>${v}</b>${s||''}</div>`;
const kp='<div class="kpis">'+kpi('Income',esc(money(cur.income)),dtag(cur.income,prev.income,true))+kpi('Expenses',esc(money(cur.expenses)),dtag(cur.expenses,prev.expenses,false))+kpi('Profit / (loss)',`<span style="color:${cur.profit<0?'var(--over)':'#0a8f5b'}">${esc(money(cur.profit))}</span>`,margin==null?'':`<small>Margin ${margin}%</small>`)+kpi('Visitors',esc(String(cur.visitors)),dtag(cur.visitors,prev.visitors,true))+kpi('Park income per visitor',perV==null?'-':esc(money(Math.round(perV))),'<small>bills only</small>')+kpi('Average per active day',activeDays?esc(money(Math.round(cur.income/activeDays))):'-',`<small>${activeDays} day${activeDays===1?'':'s'} with income</small>`)+'</div>';
// months trend (6 months)
const ms=[];for(let i=5;i>=0;i--){const d=new Date(+pa[0],+pa[1]-1-i,1);ms.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'))}
const mt=ms.map(finMT),mlab=ms.map(x=>new Date(+x.slice(0,4),+x.slice(5)-1,1).toLocaleDateString([], {month:'short'}));
// expense categories
const cats={};cur.exE.forEach(x=>{const k=x.category||'Other';cats[k]=(cats[k]||0)+Number(x.amount)});if(cur.e2)cats['Salaries and advances']=cur.e2;if(cur.e3)cats['EMI and loan repayments']=cur.e3;
const ck=Object.keys(cats).sort((a,b)=>cats[b]-cats[a]),ctot=ck.reduce((s,k)=>s+cats[k],0);
const hb=(label,v,tot,color)=>`<div class="hbar"><span class="hl">${esc(label)}</span><span class="ht"><i style="width:${tot>0?Math.max(2,v*100/tot):0}%;background:${color}"></i></span><span class="hv">${esc(money(v))}${tot>0?' \u00B7 '+Math.round(v*100/tot)+'%':''}</span></div>`;
const catHtml=ck.length?ck.slice(0,8).map(k=>hb(k,cats[k],ctot,'#e5484d')).join('')+(ck.length>8?`<p class="hint">and ${ck.length-8} smaller categories</p>`:''):'<p class="hint">No expenses this month.</p>';
// cash / upi
const cashIn=fsum(cur.inc,r=>Number(r.bills_cash)+Number(r.topup_cash))+fsum(cur.mi.filter(x=>x.method==='cash'),x=>Number(x.amount)),upiIn=fsum(cur.inc,r=>Number(r.bills_upi)+Number(r.topup_upi))+fsum(cur.mi.filter(x=>x.method==='upi'),x=>Number(x.amount));
const xs=[].concat(cur.exE,cur.exS,cur.exL),cashEx=fsum(xs.filter(x=>x.method==='cash'),x=>Number(x.amount)),upiEx=fsum(xs.filter(x=>x.method==='upi'),x=>Number(x.amount));
const mix=(a,b,t,l1,l2)=>hb(l1,a,t,'#12a150')+hb(l2,b,t,'#2f6fed')+hb('Bank / not stated',Math.max(0,t-a-b),t,'#98a2b3');
// weekday
const wd=[0,0,0,0,0,0,0],wc=[0,0,0,0,0,0,0],byDay={};
F.inc.forEach(r=>{byDay[r.day]=(byDay[r.day]||0)+Number(r.bills_cash)+Number(r.bills_upi)});
Object.keys(byDay).forEach(d=>{const a=d.split('-'),w=(new Date(+a[0],+a[1]-1,+a[2]).getDay()+6)%7;wd[w]+=byDay[d];wc[w]++});
const wavg=wd.map((v,i)=>wc[i]?v/wc[i]:0),wl=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],bw=wavg.indexOf(Math.max(...wavg));
// hours
const hrs=[];for(let h=9;h<=21;h++)hrs.push(h);
const hv=hrs.map(h=>fsum(cur.vis.filter(r=>+r.hr===h),r=>Number(r.n))),peak=hrs[hv.indexOf(Math.max(...hv))];
const hl=h=>(h>12?h-12:h)+(h>=12?'p':'a');
const ar=a=>fsum(cur.vis.filter(r=>r.area===a),r=>Number(r.n)),nw=fsum(cur.vis.filter(r=>r.ctype==='new'),r=>Number(r.n));
const ins=[];
if(Math.max(...dayInc)>0)ins.push(`Best income day: <b>${esc(dLabel(days[bestI]))}</b> (${esc(money(dayInc[bestI]))}).`);
if(ck.length)ins.push(`Biggest expense: <b>${esc(ck[0])}</b> (${esc(money(cats[ck[0]]))}, ${Math.round(cats[ck[0]]*100/ctot)}% of expenses).`);
if(Math.max(...wavg)>0)ins.push(`Strongest weekday for park bills: <b>${wl[bw]}</b> (average ${esc(money(Math.round(wavg[bw])))}).`);
if(Math.max(...hv)>0)ins.push(`Busiest check-in hour: <b>${hl(peak)}</b> (${Math.max(...hv)} visitors this month).`);
if(cur.visitors>0)ins.push(`Visitors: ${ar('trampoline')} trampoline, ${ar('softplay')} soft play; ${Math.round(nw*100/cur.visitors)}% new customers.`);
if(prev.profit!==0||prev.income>0)ins.push(`Profit last month: ${esc(money(prev.profit))}; this month: ${esc(money(cur.profit))}.`);
return `<p class="hint" style="margin:0 0 10px">${esc(mLabel(m))}. Park income comes from the tracker's bills and prepaid top-ups; other income and expenses are the entries in Finance.</p>${kp}
<div class="panel" style="margin-top:14px"><h2>Daily income and expenses</h2>${svgChart(days.map(d=>String(+d.slice(8))),[{name:'Income',color:'#12a150',data:dayInc},{name:'Expenses',color:'#e5484d',data:dayExp}],{label:'Daily income and expenses'})}</div>
<div class="panel" style="margin-top:14px"><h2>Last 6 months</h2>${svgChart(mlab,[{name:'Income',color:'#12a150',data:mt.map(x=>x.income)},{name:'Expenses',color:'#e5484d',data:mt.map(x=>x.expenses)}],{label:'Monthly income and expenses'})}<div class="scroll"><table><thead><tr><th></th>${mlab.map(l=>'<th>'+esc(l)+'</th>').join('')}</tr></thead><tbody><tr><td>Profit</td>${mt.map(x=>`<td class="num" style="color:${x.profit<0?'var(--over)':'inherit'}">${esc(money(x.profit))}</td>`).join('')}</tr></tbody></table></div></div>
<div class="grid2" style="margin-top:14px"><div class="panel"><h2>Where the money went</h2>${catHtml}</div><div class="panel"><h2>Income by payment mode</h2>${cur.income>0?mix(cashIn,upiIn,cur.income,'Cash','UPI'):'<p class="hint">No income this month.</p>'}<h2 style="margin-top:14px">Expenses by payment mode</h2>${cur.expenses>0?mix(cashEx,upiEx,cur.expenses,'Cash','UPI'):'<p class="hint">No expenses this month.</p>'}</div></div>
<div class="grid2" style="margin-top:14px"><div class="panel"><h2>Average park bills by weekday</h2>${svgChart(wl,[{name:'Average',color:'#2f6fed',data:wavg.map(Math.round)}],{h:170,label:'Weekday average'})}</div><div class="panel"><h2>Check-ins by hour</h2>${svgChart(hrs.map(hl),[{name:'Visitors',color:'#a855f7',data:hv}],{h:170,label:'Check-ins by hour'}).replace(/<text[^>]*>(\d[\dk.L]*)<\/text>/g,m2=>m2)}</div></div>
<div class="panel" style="margin-top:14px"><h2>Insights</h2>${ins.length?'<ul class="ins">'+ins.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'<p class="hint">Add income, expenses and bills to see insights.</p>'}</div>`;
}
(async function boot(){
$$('img.logo').forEach(i=>{i.src=LOGO});
soundOn=lsGet('ufh4_sound')!=='0';syncSound();syncNotifBtn();
const wantDemo=false;
if(wantDemo){}
else if(!configured()){gateSetup();return}
else{
showGate('<p>Connecting...</p>');
try{B=await makeSupabaseBackend({url:CONFIG.supabaseUrl,key:CONFIG.supabaseKey},{recovery:()=>{recovering=true;gateRecovery()}})}
catch(e){
showGate('<p>Could not load the database tools. Check the internet connection and try again.</p><button class="btn primary block" id="retry">Try again</button>');
$('#retry').onclick=()=>location.reload();return;
}
}
B.onAuth(onAuthChange);
})();