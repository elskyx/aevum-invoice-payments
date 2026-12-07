(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[37474,e=>{var t=e.i(44445);class r extends t.B{constructor(e,r,o,n){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=e,this.outputLen=r,this.padOffset=o,this.isLE=n,this.buffer=new Uint8Array(e),this.view=(0,t.y)(this.buffer)}update(e){(0,t.s)(this),e=(0,t.D)(e),(0,t.C)(e);let{view:r,buffer:o,blockLen:n}=this,a=e.length;for(let i=0;i<a;){let s=Math.min(n-this.pos,a-i);if(s===n){let r=(0,t.y)(e);for(;n<=a-i;i+=n)this.process(r,i);continue}o.set(e.subarray(i,i+s),this.pos),this.pos+=s,i+=s,this.pos===n&&(this.process(r,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){(0,t.s)(this),(0,t.W)(e,this),this.finished=!0;let{buffer:r,view:o,blockLen:n,isLE:a}=this,{pos:i}=this;r[i++]=128,(0,t.f)(this.buffer.subarray(i)),this.padOffset>n-i&&(this.process(o,0),i=0);for(let e=i;e<n;e++)r[e]=0;!function(e,t,r,o){if("function"==typeof e.setBigUint64)return e.setBigUint64(t,r,o);let n=BigInt(32),a=BigInt(0xffffffff),i=Number(r>>n&a),s=Number(r&a),l=4*!!o,c=4*!o;e.setUint32(t+l,i,o),e.setUint32(t+c,s,o)}(o,n-8,BigInt(8*this.length),a),this.process(o,0);let s=(0,t.y)(e),l=this.outputLen;if(l%4)throw Error("_sha2: outputLen should be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw Error("_sha2: outputLen bigger than state");for(let e=0;e<c;e++)s.setUint32(4*e,u[e],a)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let r=e.slice(0,t);return this.destroy(),r}_cloneInto(e){e||(e=new this.constructor),e.set(...this.get());let{blockLen:t,buffer:r,length:o,finished:n,destroyed:a,pos:i}=this;return e.destroyed=a,e.finished=n,e.length=o,e.pos=i,o%t&&e.buffer.set(r),e}clone(){return this._cloneInto()}}let o=Uint32Array.from([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]),n=Uint32Array.from([0xc1059ed8,0x367cd507,0x3070dd17,0xf70e5939,0xffc00b31,0x68581511,0x64f98fa7,0xbefa4fa4]),a=Uint32Array.from([0xcbbb9d5d,0xc1059ed8,0x629a292a,0x367cd507,0x9159015a,0x3070dd17,0x152fecd8,0xf70e5939,0x67332667,0xffc00b31,0x8eb44a87,0x68581511,0xdb0c2e0d,0x64f98fa7,0x47b5481d,0xbefa4fa4]),i=Uint32Array.from([0x6a09e667,0xf3bcc908,0xbb67ae85,0x84caa73b,0x3c6ef372,0xfe94f82b,0xa54ff53a,0x5f1d36f1,0x510e527f,0xade682d1,0x9b05688c,0x2b3e6c1f,0x1f83d9ab,0xfb41bd6b,0x5be0cd19,0x137e2179]);var s=e.i(82469);let l=Uint32Array.from([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]),c=new Uint32Array(64);class u extends r{constructor(e=32){super(64,e,8,!1),this.A=0|o[0],this.B=0|o[1],this.C=0|o[2],this.D=0|o[3],this.E=0|o[4],this.F=0|o[5],this.G=0|o[6],this.H=0|o[7]}get(){let{A:e,B:t,C:r,D:o,E:n,F:a,G:i,H:s}=this;return[e,t,r,o,n,a,i,s]}set(e,t,r,o,n,a,i,s){this.A=0|e,this.B=0|t,this.C=0|r,this.D=0|o,this.E=0|n,this.F=0|a,this.G=0|i,this.H=0|s}process(e,r){for(let t=0;t<16;t++,r+=4)c[t]=e.getUint32(r,!1);for(let e=16;e<64;e++){let r=c[e-15],o=c[e-2],n=(0,t.M)(r,7)^(0,t.M)(r,18)^r>>>3,a=(0,t.M)(o,17)^(0,t.M)(o,19)^o>>>10;c[e]=a+c[e-7]+n+c[e-16]|0}let{A:o,B:n,C:a,D:i,E:s,F:u,G:p,H:d}=this;for(let e=0;e<64;e++){var h,f,y,w;let r=d+((0,t.M)(s,6)^(0,t.M)(s,11)^(0,t.M)(s,25))+((h=s)&u^~h&p)+l[e]+c[e]|0,m=((0,t.M)(o,2)^(0,t.M)(o,13)^(0,t.M)(o,22))+((f=o)&(y=n)^f&(w=a)^y&w)|0;d=p,p=u,u=s,s=i+r|0,i=a,a=n,n=o,o=r+m|0}o=o+this.A|0,n=n+this.B|0,a=a+this.C|0,i=i+this.D|0,s=s+this.E|0,u=u+this.F|0,p=p+this.G|0,d=d+this.H|0,this.set(o,n,a,i,s,u,p,d)}roundClean(){(0,t.f)(c)}destroy(){this.set(0,0,0,0,0,0,0,0),(0,t.f)(this.buffer)}}class p extends u{constructor(){super(28),this.A=0|n[0],this.B=0|n[1],this.C=0|n[2],this.D=0|n[3],this.E=0|n[4],this.F=0|n[5],this.G=0|n[6],this.H=0|n[7]}}let d=s.$(["0x428a2f98d728ae22","0x7137449123ef65cd","0xb5c0fbcfec4d3b2f","0xe9b5dba58189dbbc","0x3956c25bf348b538","0x59f111f1b605d019","0x923f82a4af194f9b","0xab1c5ed5da6d8118","0xd807aa98a3030242","0x12835b0145706fbe","0x243185be4ee4b28c","0x550c7dc3d5ffb4e2","0x72be5d74f27b896f","0x80deb1fe3b1696b1","0x9bdc06a725c71235","0xc19bf174cf692694","0xe49b69c19ef14ad2","0xefbe4786384f25e3","0x0fc19dc68b8cd5b5","0x240ca1cc77ac9c65","0x2de92c6f592b0275","0x4a7484aa6ea6e483","0x5cb0a9dcbd41fbd4","0x76f988da831153b5","0x983e5152ee66dfab","0xa831c66d2db43210","0xb00327c898fb213f","0xbf597fc7beef0ee4","0xc6e00bf33da88fc2","0xd5a79147930aa725","0x06ca6351e003826f","0x142929670a0e6e70","0x27b70a8546d22ffc","0x2e1b21385c26c926","0x4d2c6dfc5ac42aed","0x53380d139d95b3df","0x650a73548baf63de","0x766a0abb3c77b2a8","0x81c2c92e47edaee6","0x92722c851482353b","0xa2bfe8a14cf10364","0xa81a664bbc423001","0xc24b8b70d0f89791","0xc76c51a30654be30","0xd192e819d6ef5218","0xd69906245565a910","0xf40e35855771202a","0x106aa07032bbd1b8","0x19a4c116b8d2d0c8","0x1e376c085141ab53","0x2748774cdf8eeb99","0x34b0bcb5e19b48a8","0x391c0cb3c5c95a63","0x4ed8aa4ae3418acb","0x5b9cca4f7763e373","0x682e6ff3d6b2b8a3","0x748f82ee5defb2fc","0x78a5636f43172f60","0x84c87814a1f0ab72","0x8cc702081a6439ec","0x90befffa23631e28","0xa4506cebde82bde9","0xbef9a3f7b2c67915","0xc67178f2e372532b","0xca273eceea26619c","0xd186b8c721c0c207","0xeada7dd6cde0eb1e","0xf57d4f7fee6ed178","0x06f067aa72176fba","0x0a637dc5a2c898a6","0x113f9804bef90dae","0x1b710b35131c471b","0x28db77f523047d84","0x32caab7b40c72493","0x3c9ebe0a15c9bebc","0x431d67c49c100d4c","0x4cc5d4becb3e42b6","0x597f299cfc657e2a","0x5fcb6fab3ad6faec","0x6c44198c4a475817"].map(e=>BigInt(e))),h=d[0],f=d[1],y=new Uint32Array(80),w=new Uint32Array(80);class m extends r{constructor(e=64){super(128,e,16,!1),this.Ah=0|i[0],this.Al=0|i[1],this.Bh=0|i[2],this.Bl=0|i[3],this.Ch=0|i[4],this.Cl=0|i[5],this.Dh=0|i[6],this.Dl=0|i[7],this.Eh=0|i[8],this.El=0|i[9],this.Fh=0|i[10],this.Fl=0|i[11],this.Gh=0|i[12],this.Gl=0|i[13],this.Hh=0|i[14],this.Hl=0|i[15]}get(){let{Ah:e,Al:t,Bh:r,Bl:o,Ch:n,Cl:a,Dh:i,Dl:s,Eh:l,El:c,Fh:u,Fl:p,Gh:d,Gl:h,Hh:f,Hl:y}=this;return[e,t,r,o,n,a,i,s,l,c,u,p,d,h,f,y]}set(e,t,r,o,n,a,i,s,l,c,u,p,d,h,f,y){this.Ah=0|e,this.Al=0|t,this.Bh=0|r,this.Bl=0|o,this.Ch=0|n,this.Cl=0|a,this.Dh=0|i,this.Dl=0|s,this.Eh=0|l,this.El=0|c,this.Fh=0|u,this.Fl=0|p,this.Gh=0|d,this.Gl=0|h,this.Hh=0|f,this.Hl=0|y}process(e,t){for(let r=0;r<16;r++,t+=4)y[r]=e.getUint32(t),w[r]=e.getUint32(t+=4);for(let e=16;e<80;e++){let t=0|y[e-15],r=0|w[e-15],o=s.q(t,r,1)^s.q(t,r,8)^s.a(t,r,7),n=s.h(t,r,1)^s.h(t,r,8)^s.I(t,r,7),a=0|y[e-2],i=0|w[e-2],l=s.q(a,i,19)^s.u(a,i,61)^s.a(a,i,6),c=s.h(a,i,19)^s.N(a,i,61)^s.I(a,i,6),u=s.Z(n,c,w[e-7],w[e-16]),p=s.l(u,o,l,y[e-7],y[e-16]);y[e]=0|p,w[e]=0|u}let{Ah:r,Al:o,Bh:n,Bl:a,Ch:i,Cl:l,Dh:c,Dl:u,Eh:p,El:d,Fh:m,Fl:b,Gh:g,Gl:x,Hh:k,Hl:v}=this;for(let e=0;e<80;e++){let t=s.q(p,d,14)^s.q(p,d,18)^s.u(p,d,41),C=s.h(p,d,14)^s.h(p,d,18)^s.N(p,d,41),W=p&m^~p&g,I=d&b^~d&x,O=s.c(v,C,I,f[e],w[e]),_=s.p(O,k,t,W,h[e],y[e]),T=0|O,N=s.q(r,o,28)^s.u(r,o,34)^s.u(r,o,39),A=s.h(r,o,28)^s.N(r,o,34)^s.N(r,o,39),B=r&n^r&i^n&i,P=o&a^o&l^a&l;k=0|g,v=0|x,g=0|m,x=0|b,m=0|p,b=0|d,({h:p,l:d}=s.s(0|c,0|u,0|_,0|T)),c=0|i,u=0|l,i=0|n,l=0|a,n=0|r,a=0|o;let R=s.d(T,A,P);r=s.H(R,_,N,B),o=0|R}({h:r,l:o}=s.s(0|this.Ah,0|this.Al,0|r,0|o)),({h:n,l:a}=s.s(0|this.Bh,0|this.Bl,0|n,0|a)),({h:i,l:l}=s.s(0|this.Ch,0|this.Cl,0|i,0|l)),({h:c,l:u}=s.s(0|this.Dh,0|this.Dl,0|c,0|u)),({h:p,l:d}=s.s(0|this.Eh,0|this.El,0|p,0|d)),({h:m,l:b}=s.s(0|this.Fh,0|this.Fl,0|m,0|b)),({h:g,l:x}=s.s(0|this.Gh,0|this.Gl,0|g,0|x)),({h:k,l:v}=s.s(0|this.Hh,0|this.Hl,0|k,0|v)),this.set(r,o,n,a,i,l,c,u,p,d,m,b,g,x,k,v)}roundClean(){(0,t.f)(y,w)}destroy(){(0,t.f)(this.buffer),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}}class b extends m{constructor(){super(48),this.Ah=0|a[0],this.Al=0|a[1],this.Bh=0|a[2],this.Bl=0|a[3],this.Ch=0|a[4],this.Cl=0|a[5],this.Dh=0|a[6],this.Dl=0|a[7],this.Eh=0|a[8],this.El=0|a[9],this.Fh=0|a[10],this.Fl=0|a[11],this.Gh=0|a[12],this.Gl=0|a[13],this.Hh=0|a[14],this.Hl=0|a[15]}}let g=(0,t.O)(()=>new u),x=(0,t.O)(()=>new p),k=(0,t.O)(()=>new m),v=(0,t.O)(()=>new b);e.s(["h",0,p,"i",0,u,"z",0,x,"E",0,g,"u",0,v,"s",0,k],37474)},32440,e=>{var t=`{
  "connect_wallet": {
    "label": "Connect Wallet",
    "wrong_network": {
      "label": "Wrong network"
    }
  },

  "intro": {
    "title": "What is a Wallet?",
    "description": "A wallet is used to send, receive, store, and display digital assets. It's also a new way to log in, without needing to create new accounts and passwords on every website.",
    "digital_asset": {
      "title": "A Home for your Digital Assets",
      "description": "Wallets are used to send, receive, store, and display digital assets like Ethereum and NFTs."
    },
    "login": {
      "title": "A New Way to Log In",
      "description": "Instead of creating new accounts and passwords on every website, just connect your wallet."
    },
    "get": {
      "label": "Get a Wallet"
    },
    "learn_more": {
      "label": "Learn More"
    }
  },

  "sign_in": {
    "label": "Verify your account",
    "description": "To finish connecting, you must sign a message in your wallet to verify that you are the owner of this account.",
    "message": {
      "send": "Sign message",
      "preparing": "Preparing message...",
      "cancel": "Cancel",
      "preparing_error": "Error preparing message, please retry!"
    },
    "signature": {
      "waiting": "Waiting for signature...",
      "verifying": "Verifying signature...",
      "signing_error": "Error signing message, please retry!",
      "verifying_error": "Error verifying signature, please retry!",
      "oops_error": "Oops, something went wrong!"
    }
  },

  "connect": {
    "label": "Connect",
    "title": "Connect a Wallet",
    "new_to_ethereum": {
      "description": "New to Ethereum wallets?",
      "learn_more": {
        "label": "Learn More"
      }
    },
    "learn_more": {
      "label": "Learn more"
    },
    "recent": "Recent",
    "status": {
      "opening": "Opening %{wallet}...",
      "connecting": "Connecting",
      "connect_mobile": "Continue in %{wallet}",
      "not_installed": "%{wallet} is not installed",
      "not_available": "%{wallet} is not available",
      "confirm": "Confirm connection in the extension",
      "confirm_mobile": "Accept connection request in the wallet"
    },
    "secondary_action": {
      "get": {
        "description": "Don't have %{wallet}?",
        "label": "GET"
      },
      "install": {
        "label": "INSTALL"
      },
      "retry": {
        "label": "RETRY"
      }
    },
    "walletconnect": {
      "description": {
        "full": "Need the official WalletConnect modal?",
        "compact": "Need the WalletConnect modal?"
      },
      "open": {
        "label": "OPEN"
      }
    }
  },

  "connect_scan": {
    "title": "Scan with %{wallet}",
    "fallback_title": "Scan with your phone"
  },

  "connector_group": {
    "installed": "Installed",
    "recommended": "Recommended",
    "other": "Other",
    "popular": "Popular",
    "more": "More",
    "others": "Others"
  },

  "get": {
    "title": "Get a Wallet",
    "action": {
      "label": "GET"
    },
    "mobile": {
      "description": "Mobile Wallet"
    },
    "extension": {
      "description": "Browser Extension"
    },
    "mobile_and_extension": {
      "description": "Mobile Wallet and Extension"
    },
    "mobile_and_desktop": {
      "description": "Mobile and Desktop Wallet"
    },
    "looking_for": {
      "title": "Not what you're looking for?",
      "mobile": {
        "description": "Select a wallet on the main screen to get started with a different wallet provider."
      },
      "desktop": {
        "compact_description": "Select a wallet on the main screen to get started with a different wallet provider.",
        "wide_description": "Select a wallet on the left to get started with a different wallet provider."
      }
    }
  },

  "get_options": {
    "title": "Get started with %{wallet}",
    "short_title": "Get %{wallet}",
    "mobile": {
      "title": "%{wallet} for Mobile",
      "description": "Use the mobile wallet to explore the world of Ethereum.",
      "download": {
        "label": "Get the app"
      }
    },
    "extension": {
      "title": "%{wallet} for %{browser}",
      "description": "Access your wallet right from your favorite web browser.",
      "download": {
        "label": "Add to %{browser}"
      }
    },
    "desktop": {
      "title": "%{wallet} for %{platform}",
      "description": "Access your wallet natively from your powerful desktop.",
      "download": {
        "label": "Add to %{platform}"
      }
    }
  },

  "get_mobile": {
    "title": "Install %{wallet}",
    "description": "Scan with your phone to download on iOS or Android",
    "continue": {
      "label": "Continue"
    }
  },

  "get_instructions": {
    "mobile": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "extension": {
      "refresh": {
        "label": "Refresh"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "desktop": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    }
  },

  "chains": {
    "title": "Switch Networks",
    "wrong_network": "Wrong network detected, switch or disconnect to continue.",
    "confirm": "Confirm in Wallet",
    "switching_not_supported": "Your wallet does not support switching networks from %{appName}. Try switching networks from within your wallet instead.",
    "switching_not_supported_fallback": "Your wallet does not support switching networks from this app. Try switching networks from within your wallet instead.",
    "disconnect": "Disconnect",
    "connected": "Connected"
  },

  "profile": {
    "disconnect": {
      "label": "Disconnect"
    },
    "copy_address": {
      "label": "Copy Address",
      "copied": "Copied!"
    },
    "explorer": {
      "label": "View more on explorer"
    },
    "transactions": {
      "description": "%{appName} transactions will appear here...",
      "description_fallback": "Your transactions will appear here...",
      "recent": {
        "title": "Recent Transactions"
      },
      "clear": {
        "label": "Clear All"
      }
    }
  },

  "wallet_connectors": {
    "ready": {
      "qr_code": {
        "step1": {
          "description": "Add Ready to your home screen for faster access to your wallet.",
          "title": "Open the Ready app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "berasig": {
      "extension": {
        "step1": {
          "title": "Install the BeraSig extension",
          "description": "We recommend pinning BeraSig to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "best": {
      "qr_code": {
        "step1": {
          "title": "Open the Best Wallet app",
          "description": "Add Best Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bifrost": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bifrost Wallet on your home screen for quicker access.",
          "title": "Open the Bifrost Wallet app"
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "bitget": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bitget Wallet on your home screen for quicker access.",
          "title": "Open the Bitget Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Bitget Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitget Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitski": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Bitski to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitski extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitverse": {
      "qr_code": {
        "step1": {
          "title": "Open the Bitverse Wallet app",
          "description": "Add Bitverse Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bloom": {
      "desktop": {
        "step1": {
          "title": "Open the Bloom Wallet app",
          "description": "We recommend putting Bloom Wallet on your home screen for quicker access."
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you have a wallet, click on Connect to connect via Bloom. A connection prompt in the app will appear for you to confirm the connection.",
          "title": "Click on Connect"
        }
      }
    },

    "bybit": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bybit on your home screen for faster access to your wallet.",
          "title": "Open the Bybit app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Bybit Wallet for easy access.",
          "title": "Install the Bybit Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Bybit Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "binance": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Binance on your home screen for faster access to your wallet.",
          "title": "Open the Binance app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Binance Wallet extension",
          "description": "We recommend pinning Binance Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "coin98": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coin98 Wallet on your home screen for faster access to your wallet.",
          "title": "Open the Coin98 Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Coin98 Wallet for easy access.",
          "title": "Install the Coin98 Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Coin98 Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "coinbase": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coinbase Wallet on your home screen for quicker access.",
          "title": "Open the Coinbase Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using the cloud backup feature.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Coinbase Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Coinbase Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "compass": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Compass Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Compass Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "core": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Core on your home screen for faster access to your wallet.",
          "title": "Open the Core app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Core to your taskbar for quicker access to your wallet.",
          "title": "Install the Core extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "fox": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting FoxWallet on your home screen for quicker access.",
          "title": "Open the FoxWallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "frontier": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Frontier Wallet on your home screen for quicker access.",
          "title": "Open the Frontier Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Frontier Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Frontier Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "im_token": {
      "qr_code": {
        "step1": {
          "title": "Open the imToken app",
          "description": "Put imToken app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "iopay": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting ioPay on your home screen for faster access to your wallet.",
          "title": "Open the ioPay app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      }
    },

    "kaikas": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaikas to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaikas extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaikas app",
          "description": "Put Kaikas app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kaia": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaia to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaia extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaia app",
          "description": "Put Kaia app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kraken": {
      "qr_code": {
        "step1": {
          "title": "Open the Kraken Wallet app",
          "description": "Add Kraken Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "kresus": {
      "qr_code": {
        "step1": {
          "title": "Open the Kresus Wallet app",
          "description": "Add Kresus Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "magicEden": {
      "extension": {
        "step1": {
          "title": "Install the Magic Eden extension",
          "description": "We recommend pinning Magic Eden to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "metamask": {
      "qr_code": {
        "step1": {
          "title": "Open the MetaMask app",
          "description": "We recommend putting MetaMask on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the MetaMask extension",
          "description": "We recommend pinning MetaMask to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "nestwallet": {
      "extension": {
        "step1": {
          "title": "Install the NestWallet extension",
          "description": "We recommend pinning NestWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "okx": {
      "qr_code": {
        "step1": {
          "title": "Open the OKX Wallet app",
          "description": "We recommend putting OKX Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the OKX Wallet extension",
          "description": "We recommend pinning OKX Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "omni": {
      "qr_code": {
        "step1": {
          "title": "Open the Omni app",
          "description": "Add Omni to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your home screen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "1inch": {
      "qr_code": {
        "step1": {
          "description": "Put 1inch Wallet on your home screen for faster access to your wallet.",
          "title": "Open the 1inch Wallet app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "token_pocket": {
      "qr_code": {
        "step1": {
          "title": "Open the TokenPocket app",
          "description": "We recommend putting TokenPocket on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the TokenPocket extension",
          "description": "We recommend pinning TokenPocket to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "trust": {
      "qr_code": {
        "step1": {
          "title": "Open the Trust Wallet app",
          "description": "Put Trust Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Trust Wallet extension",
          "description": "Click at the top right of your browser and pin Trust Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up Trust Wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "uniswap": {
      "qr_code": {
        "step1": {
          "title": "Open the Uniswap app",
          "description": "Add Uniswap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "zerion": {
      "qr_code": {
        "step1": {
          "title": "Open the Zerion app",
          "description": "We recommend putting Zerion on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Zerion extension",
          "description": "We recommend pinning Zerion to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rainbow": {
      "qr_code": {
        "step1": {
          "title": "Open the Rainbow app",
          "description": "We recommend putting Rainbow on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "You can easily backup your wallet using our backup feature on your phone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "enkrypt": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Enkrypt Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Enkrypt Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "frame": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Frame to your taskbar for quicker access to your wallet.",
          "title": "Install Frame & the companion extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "one_key": {
      "extension": {
        "step1": {
          "title": "Install the OneKey Wallet extension",
          "description": "We recommend pinning OneKey Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "paraswap": {
      "qr_code": {
        "step1": {
          "title": "Open the ParaSwap app",
          "description": "Add ParaSwap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "phantom": {
      "extension": {
        "step1": {
          "title": "Install the Phantom extension",
          "description": "We recommend pinning Phantom to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rabby": {
      "extension": {
        "step1": {
          "title": "Install the Rabby extension",
          "description": "We recommend pinning Rabby to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "ronin": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Ronin Wallet on your home screen for quicker access.",
          "title": "Open the Ronin Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Ronin Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Ronin Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "ramper": {
      "extension": {
        "step1": {
          "title": "Install the Ramper extension",
          "description": "We recommend pinning Ramper to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safeheron": {
      "extension": {
        "step1": {
          "title": "Install the Core extension",
          "description": "We recommend pinning Safeheron to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "taho": {
      "extension": {
        "step1": {
          "title": "Install the Taho extension",
          "description": "We recommend pinning Taho to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "wigwam": {
      "extension": {
        "step1": {
          "title": "Install the Wigwam extension",
          "description": "We recommend pinning Wigwam to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "talisman": {
      "extension": {
        "step1": {
          "title": "Install the Talisman extension",
          "description": "We recommend pinning Talisman to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import an Ethereum Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "ctrl": {
      "extension": {
        "step1": {
          "title": "Install the CTRL Wallet extension",
          "description": "We recommend pinning CTRL Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "zeal": {
      "qr_code": {
        "step1": {
          "title": "Open the Zeal app",
          "description": "Add Zeal Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Zeal extension",
          "description": "We recommend pinning Zeal to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safepal": {
      "extension": {
        "step1": {
          "title": "Install the SafePal Wallet extension",
          "description": "Click at the top right of your browser and pin SafePal Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up SafePal Wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SafePal Wallet app",
          "description": "Put SafePal Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "desig": {
      "extension": {
        "step1": {
          "title": "Install the Desig extension",
          "description": "We recommend pinning Desig to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "subwallet": {
      "extension": {
        "step1": {
          "title": "Install the SubWallet extension",
          "description": "We recommend pinning SubWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SubWallet app",
          "description": "We recommend putting SubWallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "clv": {
      "extension": {
        "step1": {
          "title": "Install the CLV Wallet extension",
          "description": "We recommend pinning CLV Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the CLV Wallet app",
          "description": "We recommend putting CLV Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "okto": {
      "qr_code": {
        "step1": {
          "title": "Open the Okto app",
          "description": "Add Okto to your home screen for quick access"
        },
        "step2": {
          "title": "Create an MPC Wallet",
          "description": "Create an account and generate a wallet"
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Tap the Scan QR icon at the top right and confirm the prompt to connect."
        }
      }
    },

    "ledger": {
      "desktop": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "Set up a new Ledger or connect to an existing one."
        },
        "step3": {
          "title": "Connect",
          "description": "A connection prompt will appear for you to connect your wallet."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "You can either sync with the desktop app or connect your Ledger."
        },
        "step3": {
          "title": "Scan the code",
          "description": "Tap WalletConnect then Switch to Scanner. After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "valora": {
      "qr_code": {
        "step1": {
          "title": "Open the Valora app",
          "description": "We recommend putting Valora on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "gate": {
      "qr_code": {
        "step1": {
          "title": "Open the Gate app",
          "description": "We recommend putting Gate on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Gate extension",
          "description": "We recommend pinning Gate to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "gemini": {
      "qr_code": {
        "step1": {
          "title": "Open keys.gemini.com",
          "description": "Visit keys.gemini.com on your mobile browser - no app download required."
        },
        "step2": {
          "title": "Create Your Wallet Instantly",
          "description": "Set up your smart wallet in seconds using your device's built-in authentication."
        },
        "step3": {
          "title": "Scan to Connect",
          "description": "Scan the QR code to instantly connect your wallet - it just works."
        }
      },
      "extension": {
        "step1": {
          "title": "Go to keys.gemini.com",
          "description": "No extensions or downloads needed - your wallet lives securely in the browser."
        },
        "step2": {
          "title": "One-Click Setup",
          "description": "Create your smart wallet instantly with passkey authentication - easier than any wallet out there."
        },
        "step3": {
          "title": "Connect and Go",
          "description": "Approve the connection and you're ready - the unopinionated wallet that just works."
        }
      }
    },

    "xportal": {
      "qr_code": {
        "step1": {
          "description": "Put xPortal on your home screen for faster access to your wallet.",
          "title": "Open the xPortal app"
        },
        "step2": {
          "description": "Create a wallet or import an existing one.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "mew": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting MEW Wallet on your home screen for quicker access.",
          "title": "Open the MEW Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using the cloud backup feature.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "zilpay": {
      "qr_code": {
        "step1": {
          "title": "Open the ZilPay app",
          "description": "Add ZilPay to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "nova": {
      "qr_code": {
        "step1": {
          "title": "Open the Nova Wallet app",
          "description": "Add Nova Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "meco": {
      "qr_code": {
        "step1": {
          "title": "Open the MeCo Wallet app",
          "description": "Put MeCo Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "anchorage_digital": {
      "extension": {
        "step1": {
          "title": "Install the Anchorage Digital extension",
          "description": "We recommend pinning Anchorage Digital to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Scan the QR code to login",
          "description": "Securely connect your organization's wallets to dApps with institutional-grade security."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you log in, click below to refresh the browser and load up the extension."
        }
      }
    }
  }
}
`;e.s(["f",0,t])},90591,61023,e=>{var t=e.i(10722),r=e.i(53477);function o(e,t={}){let{key:n="custom",methods:a,name:i="Custom Provider",retryDelay:s}=t;return({retryCount:o})=>(0,r.f)({key:n,methods:a,name:i,request:e.request.bind(e),retryCount:t.retryCount??o,retryDelay:s,type:"custom"})}e.s(["f",0,o],61023);var n=e.i(58346),a=e.i(41691),i=e.i(59569);async function s(e,r={}){let l,{assertChainId:c=!0}=r;if(r.connector){let{connector:t}=r;if("reconnecting"===e.state.status&&!t.getAccounts&&!t.getChainId)throw new i.g({connector:t});let[o,n]=await Promise.all([t.getAccounts().catch(e=>{if(null===r.account)return[];throw e}),t.getChainId()]);l={accounts:o,chainId:n,connector:t}}else l=e.state.connections.get(e.state.current);if(!l)throw new i.z;let u=r.chainId??l.chainId,p=await l.connector.getChainId();if(c&&p!==u)throw new i.p({connectionChainId:u,connectorChainId:p});let d=l.connector;if(d.getClient)return d.getClient({chainId:u});let h=(0,a.f)(r.account??l.accounts[0]);if(h&&(h.address=(0,n.A)(h.address)),r.account&&!l.accounts.some(e=>e.toLowerCase()===h.address.toLowerCase()))throw new i.T({address:h.address,connector:d});let f=e.chains.find(e=>e.id===u),y=await l.connector.getProvider({chainId:u});return(0,t.g)({account:h,chain:f,name:"Connector Client",transport:e=>o(y)({...e,retryCount:0})})}e.s(["f",0,s],90591)},53413,(e,t,r)=>{var o=Object.prototype.hasOwnProperty,n="~";function a(){}function i(e,t,r){this.fn=e,this.context=t,this.once=r||!1}function s(e,t,r,o,a){if("function"!=typeof r)throw TypeError("The listener must be a function");var s=new i(r,o||e,a),l=n?n+t:t;return e._events[l]?e._events[l].fn?e._events[l]=[e._events[l],s]:e._events[l].push(s):(e._events[l]=s,e._eventsCount++),e}function l(e,t){0==--e._eventsCount?e._events=new a:delete e._events[t]}function c(){this._events=new a,this._eventsCount=0}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1)),c.prototype.eventNames=function(){var e,t,r=[];if(0===this._eventsCount)return r;for(t in e=this._events)o.call(e,t)&&r.push(n?t.slice(1):t);return Object.getOwnPropertySymbols?r.concat(Object.getOwnPropertySymbols(e)):r},c.prototype.listeners=function(e){var t=n?n+e:e,r=this._events[t];if(!r)return[];if(r.fn)return[r.fn];for(var o=0,a=r.length,i=Array(a);o<a;o++)i[o]=r[o].fn;return i},c.prototype.listenerCount=function(e){var t=n?n+e:e,r=this._events[t];return r?r.fn?1:r.length:0},c.prototype.emit=function(e,t,r,o,a,i){var s=n?n+e:e;if(!this._events[s])return!1;var l,c,u=this._events[s],p=arguments.length;if(u.fn){switch(u.once&&this.removeListener(e,u.fn,void 0,!0),p){case 1:return u.fn.call(u.context),!0;case 2:return u.fn.call(u.context,t),!0;case 3:return u.fn.call(u.context,t,r),!0;case 4:return u.fn.call(u.context,t,r,o),!0;case 5:return u.fn.call(u.context,t,r,o,a),!0;case 6:return u.fn.call(u.context,t,r,o,a,i),!0}for(c=1,l=Array(p-1);c<p;c++)l[c-1]=arguments[c];u.fn.apply(u.context,l)}else{var d,h=u.length;for(c=0;c<h;c++)switch(u[c].once&&this.removeListener(e,u[c].fn,void 0,!0),p){case 1:u[c].fn.call(u[c].context);break;case 2:u[c].fn.call(u[c].context,t);break;case 3:u[c].fn.call(u[c].context,t,r);break;case 4:u[c].fn.call(u[c].context,t,r,o);break;default:if(!l)for(d=1,l=Array(p-1);d<p;d++)l[d-1]=arguments[d];u[c].fn.apply(u[c].context,l)}}return!0},c.prototype.on=function(e,t,r){return s(this,e,t,r,!1)},c.prototype.once=function(e,t,r){return s(this,e,t,r,!0)},c.prototype.removeListener=function(e,t,r,o){var a=n?n+e:e;if(!this._events[a])return this;if(!t)return l(this,a),this;var i=this._events[a];if(i.fn)i.fn!==t||o&&!i.once||r&&i.context!==r||l(this,a);else{for(var s=0,c=[],u=i.length;s<u;s++)(i[s].fn!==t||o&&!i[s].once||r&&i[s].context!==r)&&c.push(i[s]);c.length?this._events[a]=1===c.length?c[0]:c:l(this,a)}return this},c.prototype.removeAllListeners=function(e){var t;return e?(t=n?n+e:e,this._events[t]&&l(this,t)):(this._events=new a,this._eventsCount=0),this},c.prototype.off=c.prototype.removeListener,c.prototype.addListener=c.prototype.on,c.prefixed=n,c.EventEmitter=c,t.exports=c},85373,50158,e=>{var t=e.i(53413);t.default,e.s([],85373),e.s(["EventEmitter",()=>t.default],50158)},56007,(e,t,r)=>{e.i(14995),Object.defineProperty(r,"__esModule",{value:!0});var o={default:function(){return m},useLinkStatus:function(){return g}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=e.r(56421),i=e.r(57913),s=a._(e.r(77700)),l=e.r(11752),c=e.r(45662),u=e.r(20653),p=e.r(64228),d=e.r(13658),h=e.r(50368),f=e.r(1382),y=e.r(71455),w=e.r(13259);function m(t){var r;let o,n,a,[m,g]=(0,s.useOptimistic)(f.IDLE_LINK_STATUS),x=(0,s.useRef)(null),{href:k,as:v,children:C,prefetch:W=null,passHref:I,replace:O,shallow:_,scroll:T,onClick:N,onMouseEnter:A,onTouchStart:B,legacyBehavior:P=!1,onNavigate:R,transitionTypes:q,ref:E,unstable_dynamicOnHover:S,...M}=t;o=C,P&&("string"==typeof o||"number"==typeof o)&&(o=(0,i.jsx)("a",{children:o}));let L=s.default.useContext(c.AppRouterContext),j=!1!==W,$=!1===W?"none":!0===W?"full":"auto",F="none"!==$?"auto"===$?w.FetchStrategy.PPR:w.FetchStrategy.Full:w.FetchStrategy.PPR,G="string"==typeof(r=v||k)?r:(0,l.formatUrl)(r);if(P){if(o?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");n=s.default.Children.only(o)}let U=P?n&&"object"==typeof n&&n.ref:E,D,H=s.default.useCallback(e=>(null!==L&&(x.current=(0,f.mountLinkInstance)(e,G,L,F,j,g,D)),()=>{x.current&&((0,f.unmountLinkForCurrentNavigation)(x.current),x.current=null),(0,f.unmountPrefetchableInstance)(e)}),[j,G,L,F,g,D]),K={ref:(0,u.useMergedRef)(H,U),onClick(t){P||"function"!=typeof N||N(t),P&&n.props&&"function"==typeof n.props.onClick&&n.props.onClick(t),!L||t.defaultPrevented||function(t,r,o,n,a,i,s,l="none"){if("u">typeof window){let c,{nodeName:u}=t.currentTarget;if("A"===u.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,y.isLocalURL)(r)){n&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),i){let e=!1;if(i({preventDefault:()=>{e=!0}}),e)return}let{navigate:p}=e.r(10174);p(r,n?"replace":"push",!1===a?h.ScrollBehavior.NoScroll:h.ScrollBehavior.Default,o.current,s,l)}}(t,G,x,O,T,R,q,$)},onMouseEnter(e){P||"function"!=typeof A||A(e),P&&n.props&&"function"==typeof n.props.onMouseEnter&&n.props.onMouseEnter(e),L&&j&&(0,f.onNavigationIntent)(e.currentTarget,!0===S)},onTouchStart:function(e){P||"function"!=typeof B||B(e),P&&n.props&&"function"==typeof n.props.onTouchStart&&n.props.onTouchStart(e),L&&j&&(0,f.onNavigationIntent)(e.currentTarget,!0===S)}};return(0,p.isAbsoluteUrl)(G)?K.href=G:P&&!I&&("a"!==n.type||"href"in n.props)||(K.href=(0,d.addBasePath)(G)),a=P?s.default.cloneElement(n,K):(0,i.jsx)("a",{...M,...K,children:o}),(0,i.jsx)(b.Provider,{value:m,children:a})}let b=(0,s.createContext)(f.IDLE_LINK_STATUS),g=()=>(0,s.useContext)(b);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},20653,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return n}});let o=e.r(77700);function n(e,t){let r=(0,o.useRef)(null),n=(0,o.useRef)(null);return(0,o.useCallback)(o=>{if(null===o){let e=r.current;e&&(r.current=null,e());let t=n.current;t&&(n.current=null,t())}else e&&(r.current=a(e,o)),t&&(n.current=a(t,o))},[e,t])}function a(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},11752,(e,t,r)=>{e.i(14995),Object.defineProperty(r,"__esModule",{value:!0});var o={formatUrl:function(){return s},formatWithValidation:function(){return c},urlObjectKeys:function(){return l}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=e.r(56421)._(e.r(91364)),i=/https?|ftp|gopher|file/;function s(e){let{auth:t,hostname:r}=e,o=e.protocol||"",n=e.pathname||"",s=e.hash||"",l=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),l&&"object"==typeof l&&(l=String(a.urlQueryToSearchParams(l)));let u=e.search||l&&`?${l}`||"";return o&&!o.endsWith(":")&&(o+=":"),e.slashes||(!o||i.test(o))&&!1!==c?(c="//"+(c||""),n&&"/"!==n[0]&&(n="/"+n)):c||(c=""),s&&"#"!==s[0]&&(s="#"+s),u&&"?"!==u[0]&&(u="?"+u),n=n.replace(/[?#]/g,encodeURIComponent),u=u.replace("#","%23"),`${o}${c}${n}${u}${s}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return s(e)}},71455,(e,t,r)=>{Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return a}});let o=e.r(64228),n=e.r(88983);function a(e){if(!(0,o.isAbsoluteUrl)(e))return!0;try{let t=(0,o.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,n.hasBasePath)(r.pathname)}catch(e){return!1}}},64228,(e,t,r)=>{e.i(14995),Object.defineProperty(r,"__esModule",{value:!0});var o={DecodeError:function(){return m},MiddlewareNotFoundError:function(){return k},MissingStaticPage:function(){return x},NormalizeError:function(){return b},PageNotFoundError:function(){return g},SP:function(){return y},ST:function(){return w},WEB_VITALS:function(){return a},execOnce:function(){return i},getDisplayName:function(){return p},getLocationOrigin:function(){return c},getURL:function(){return u},isAbsoluteUrl:function(){return l},isResSent:function(){return d},loadGetInitialProps:function(){return f},normalizeRepeatedSlashes:function(){return h},stringifyError:function(){return v}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=["CLS","FCP","INP","LCP","TTFB"];function i(e){let t,r=!1;return(...o)=>(r||(r=!0,t=e(...o)),t)}let s=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=e=>{let t=e.charCodeAt(0);return!!(t>=65&&t<=90||t>=97&&t<=122)&&s.test(e)};function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function u(){let{href:e}=window.location,t=c();return e.substring(t.length)}function p(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function d(e){return e.finished||e.headersSent}function h(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function f(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await f(t.Component,t.ctx)}:{};let o=await e.getInitialProps(t);if(r&&d(r))return o;if(!o)throw Error(`"${p(e)}.getInitialProps()" should resolve to an object. But found "${o}" instead.`);return o}let y="u">typeof performance,w=y&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class m extends Error{}class b extends Error{}class g extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class x extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class k extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function v(e){return JSON.stringify({message:e.message,stack:e.stack})}},84146,91097,e=>{var t=e.i(84851),r=e.i(49753),o=e.i(37956),n=e.i(78634),a=e.i(93099),i=e.i(15201);async function s(e,{address:l,blockHash:c,blockNumber:u,blockTag:p=e.experimental_blockTag??"latest",requireCanonical:d}){let h=(0,n.f)({blockHash:c,blockNumber:u,blockTag:p,requireCanonical:d});if(e.batch?.multicall&&e.chain?.contracts?.multicall3){let n=e.chain.contracts.multicall3.address,s=(0,o.f)({abi:t.v,functionName:"getEthBalance",args:[l]}),{data:h}=await (0,a.f)(e,i.f,"call")({to:n,data:s,blockHash:c,blockNumber:u,blockTag:p,requireCanonical:d});return(0,r.f)({abi:t.v,functionName:"getEthBalance",args:[l],data:h||"0x"})}return BigInt(await e.request({method:"eth_getBalance",params:[l,h]}))}async function l(e,{address:t,blockHash:r,blockNumber:o,blockTag:a="latest",requireCanonical:i}){let s=(0,n.f)({blockHash:r,blockNumber:o,blockTag:a,requireCanonical:i}),c=await e.request({method:"eth_getCode",params:[t,s]},{dedupe:"bigint"==typeof o||void 0!==r});if("0x"!==c)return c}e.s(["f",0,s],84146),e.s(["f",0,l],91097)},37445,46955,e=>{var t=e.i(63313),r=e.i(58013),o=e.i(32844),n=e.i(42444),a=e.i(32701);let i={"0x0":"reverted","0x1":"success"};function s(e,t){let o={...e,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,contractAddress:e.contractAddress?e.contractAddress:null,cumulativeGasUsed:e.cumulativeGasUsed?BigInt(e.cumulativeGasUsed):null,effectiveGasPrice:e.effectiveGasPrice?BigInt(e.effectiveGasPrice):null,gasUsed:e.gasUsed?BigInt(e.gasUsed):null,logs:e.logs?e.logs.map(e=>(0,n.f)(e)):null,to:e.to?e.to:null,transactionIndex:e.transactionIndex?(0,r.T)(e.transactionIndex):null,status:e.status?i[e.status]:null,type:e.type?a.g[e.type]||e.type:null};return e.blobGasPrice&&(o.blobGasPrice=BigInt(e.blobGasPrice)),e.blobGasUsed&&(o.blobGasUsed=BigInt(e.blobGasUsed)),o}let l=(0,o.f)("transactionReceipt",s);async function c(e,{hash:r}){let o=await e.request({method:"eth_getTransactionReceipt",params:[r]},{dedupe:!0});if(!o)throw new t.r({hash:r});return(e.chain?.formatters?.transactionReceipt?.format||s)(o,"getTransactionReceipt")}e.s(["l",0,l,"L",0,s,"b",0,i],46955),e.s(["f",0,c],37445)},10722,e=>{var t=e.i(41691),r=e.i(72634);let o=new WeakSet,n=0;function a(e){if("object"!=typeof e||null===e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||null===t}e.s(["y",0,function(e,t){let r=(r={})=>t(e,r);for(let o of["call","calls","callWithPeriod","estimateGas","prepare","prepareRecipient","predict","simulate"])if(Object.hasOwn(t,o)){let n=t[o];r[o]=(t={})=>1===n.length?n(t):n(e,t)}for(let e of["extractEvent","extractEvents"])Object.hasOwn(t,e)&&(r[e]=t[e]);return r},"g",0,function(e){let{batch:i,chain:s,ccipRead:l,dataSuffix:c,key:u="base",name:p="Base Client",tokens:d,type:h="base"}=e,f=e.experimental_blockTag??("number"==typeof s?.experimental_preconfirmationTime?"pending":void 0),y=s?.blockTime??12e3,w=Math.min(Math.max(Math.floor(y/2),500),4e3),m=e.pollingInterval??w,b=e.cacheTime??Math.min(m,Math.floor(y/2)),g=e.account?(0,t.f)(e.account):void 0,{config:x,request:k,value:v}=e.transport({account:g,chain:s,pollingInterval:m});return function e(t){function r(r){let a=new WeakMap,i=(o={})=>{let i=o.signal&&a.get(o.signal);if(i)return i;let s=`scope.${n++}`,l=new AbortController,{signal:c}=o;c?.aborted?l.abort(c.reason):c?.addEventListener("abort",()=>l.abort(c.reason),{once:!0});let u=r.reduce((e,t)=>e.extend(t),e({...t,request:(e,r)=>t.request(e,{...r,signal:r?.signal??l.signal,uid:r?.uid??s}),uid:s}));return c&&a.set(c,u),u};return o.add(i),i}return Object.assign(t,{extend:function e(n,i){return s=>{let l=s(n);for(let e in t)"scope"!==e&&delete l[e];let c={...n,...l};for(let e in l){let t=n[e],r=l[e];a(t)&&a(r)&&(c[e]={...t,...r})}let u=[...i,s],{scope:p}=c;return Object.assign(c,{extend:e(c,u),scope:"function"==typeof p&&o.has(p)?r(u):p})}}(t,[]),scope:r([])})}({account:g,batch:i,cacheTime:b,ccipRead:l,chain:s,dataSuffix:c,key:u,name:p,pollingInterval:m,request:k,tokens:d,transport:{...x,...v},type:h,uid:(0,r.f)(),...f?{experimental_blockTag:f}:{}})}])},53477,e=>{var t=e.i(90210),r=e.i(87897),o=e.i(59955),n=e.i(5826);let a=new(e.i(28169)).f(8192);var i=e.i(91798),s=e.i(76547);function l(e){if(e instanceof t.f)return e.walk(e=>e instanceof r.y||e instanceof r.V)}var c=e.i(72634);e.s(["f",0,function({key:e,methods:r,name:u,request:p,retryCount:d=3,retryDelay:h=150,timeout:f,type:y},w){return{config:{key:e,methods:r,name:u,request:p,retryCount:d,retryDelay:h,timeout:f,type:y},request:function(e,r={}){return async(c,u={})=>{let{dedupe:p=!1,methods:d,retryDelay:h=150,retryCount:f=3,signal:y,uid:w}={...r,...u},{method:m}=c;if(d?.exclude?.includes(m)||d?.include&&!d.include.includes(m))throw new o.b(Error("method not supported"),{method:m});if(y?.aborted)throw(0,n.l)(y);let b=p?function(e,t=0){let r=0xdeadbeef^t,o=0x41c6ce57^t;for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);r=Math.imul(r^n,0x9e3779b1),o=Math.imul(o^n,0x5f356495)}return r=Math.imul(r^r>>>16,0x85ebca6b)^Math.imul(o^o>>>16,0xc2b2ae35),(0x100000000*(2097151&(o=Math.imul(o^o>>>16,0x85ebca6b)^Math.imul(r^r>>>16,0xc2b2ae35)))+(r>>>0)).toString(36)}(`${w}.${(0,s.f)(c)}`):void 0;return function(e,{enabled:t=!0,id:r}){if(!t||!r)return e();if(a.get(r))return a.get(r);let o=e().finally(()=>a.delete(r));return a.set(r,o),o}(()=>(0,i.f)(async()=>{try{return await e(c,y?{signal:y}:void 0)}catch(e){if(y?.aborted)throw(0,n.l)(y);if((0,n.c)(e))throw e;switch(e.code){case o.Q.code:throw new o.Q(e);case o.P.code:throw new o.P(e);case o.X.code:throw new o.X(e,{method:c.method});case o.u.code:throw new o.u(e);case o.D.code:throw new o.D(e);case o.L.code:throw new o.L(e);case o.V.code:throw new o.V(e);case o.j.code:throw new o.j(e);case o.g.code:throw new o.g(e);case o.b.code:throw new o.b(e,{method:c.method});case o.H.code:throw new o.H(e);case o.J.code:throw new o.J(e);case o.k.code:throw new o.k(e);case o.$.code:throw new o.$(e);case o.q.code:throw new o.q(e);case o.p.code:throw new o.p(e);case o.r.code:throw new o.r(e);case o.S.code:throw new o.S(e);case o.E.code:throw new o.E(e);case o.d.code:throw new o.d(e);case o.a.code:throw new o.a(e);case o.s.code:throw new o.s(e);case o.Y.code:throw new o.Y(e);case o.Z.code:throw new o.Z(e);case o.T.code:throw new o.T(e);case 5e3:throw new o.k(e);case o.B.code:throw new o.B(e);default:if(e instanceof t.f)throw e;throw new o.U(e)}}},{delay:({count:e,error:t})=>{let r=l(t)?.headers?.get("Retry-After");if(r){let e=Number.parseInt(r,10);if(!Number.isNaN(e))return 1e3*e;let t=Date.parse(r)-Date.now();if(t>0)return t}return~~(1<<e)*h},retryCount:f,signal:y,shouldRetry:({error:e})=>(function(e){if((0,n.c)(e))return!1;let t=l(e)?.status;if("code"in e&&"number"==typeof e.code){if(-1===e.code||e.code===o.H.code||e.code===o.D.code||429===e.code||-32007===e.code)return!0;if(!t)return!1}return!t||403===t||408===t||413===t||429===t||500===t||502===t||503===t||504===t||!1})(e)}),{enabled:p,id:b})}}(p,{methods:r,retryCount:d,retryDelay:h,uid:(0,c.f)()}),value:w}}],53477)},37810,93955,e=>{var t=e.i(87897),r=e.i(88518),o=e.i(10050),n=e.i(5826),a=e.i(66923),i=e.i(76547);let s={current:0,take(){return this.current++},reset(){this.current=0}};function l(e,r={}){let{url:o,headers:p}=function(e){try{let t=new URL(e),r=(()=>{if(t.username){let e=`${decodeURIComponent(t.username)}:${decodeURIComponent(t.password)}`;return t.username="",t.password="",{url:t.toString(),headers:{Authorization:`Basic ${btoa(e)}`}}}})();return{url:t.toString(),...r}}catch{return{url:e}}}(e);return{async request(e){let{body:l,fetchFn:d=r.fetchFn??fetch,maxResponseBodySize:h=r.maxResponseBodySize??0xa00000,onRequest:f=r.onRequest,onResponse:y=r.onResponse,timeout:w=r.timeout??1e4}=e,m={...r.fetchOptions??{},...e.fetchOptions??{}},{headers:b,method:g,signal:x}=m;try{let e,{response:r,responseBody:n}=await (0,a.f)(async({signal:e})=>{let{signal:t,cleanup:r}=function(e){let t=e.filter(e=>!!e);if(t.length<2)return{signal:t[0]??null,cleanup:()=>{}};let r=new AbortController,o=()=>{n(),r.abort(t.find(e=>e.aborted)?.reason)},n=()=>{for(let e of t)e.removeEventListener("abort",o)};for(let e of t){if(e.aborted){n(),r.abort(e.reason);break}e.addEventListener("abort",o)}return{signal:r.signal,cleanup:n}}([x,w>0?e:null]);try{let e={...m,body:Array.isArray(l)?(0,i.f)(l.map(e=>({jsonrpc:"2.0",id:e.id??s.take(),...e}))):(0,i.f)({jsonrpc:"2.0",id:l.id??s.take(),...l}),headers:{...p,"Content-Type":"application/json",...b},method:g||"POST",signal:t},r=new Request(o,e),n=await f?.(r,e)??{...e,url:o},a=await d(n.url??o,n);y&&await y(a);let u=await c(a,{maxResponseBodySize:h});return{response:a,responseBody:u}}finally{r()}},{errorInstance:new t.t({body:l,url:o}),timeout:w,signal:!0});if(r.headers.get("Content-Type")?.startsWith("application/json"))e=JSON.parse(n);else{e=n;try{e=JSON.parse(e||"{}")}catch(t){if(r.ok)throw t;e={error:e}}}let k=Array.isArray(l)&&Array.isArray(e)&&1===e.length?e[0]:e;if(!r.ok){if(u(k))throw new t.V({body:l,error:k.error,headers:r.headers,status:r.status,url:o});throw new t.y({body:l,details:(0,i.f)(e.error)||r.statusText,headers:r.headers,status:r.status,url:o})}if(!Array.isArray(l)||!l.length||Array.isArray(e)&&e.length>=l.length)return e;if(!u(k))throw Error(`Expected ${l.length} responses to batch request.`);return l.map(()=>k)}catch(e){if(x?.aborted)throw(0,n.l)(x);if((0,n.c)(e)||e instanceof t.y||e instanceof t.S||e instanceof t.V||e instanceof t.t)throw e;throw new t.y({body:l,cause:e,url:o})}}}}async function c(e,{maxResponseBodySize:r}){if(!1===r)return e.text();let o=e.headers.get("Content-Length");if(o){let e=Number(o);if(e>r)throw new t.S({maxSize:r,size:e})}if(!e.body){let o=await e.text(),n=new TextEncoder().encode(o).length;if(n>r)throw new t.S({maxSize:r,size:n});return o}let n=e.body.getReader(),a=new TextDecoder,i="",s=0;try{for(;;){let{done:e,value:o}=await n.read();if(e)break;if((s+=o.byteLength)>r)throw await n.cancel(),new t.S({maxSize:r,size:s});i+=a.decode(o,{stream:!0})}return i+=a.decode()}finally{n.releaseLock()}}function u(e){return"number"==typeof e?.error?.code&&"string"==typeof e?.error?.message}e.s(["f",0,l],93955);var p=e.i(53477);let d=0,h=new WeakMap;e.s(["f",0,function(e,n={}){let{batch:a,fetchFn:i,fetchOptions:s,key:c="http",maxResponseBodySize:u,methods:f,name:y="HTTP JSON-RPC",onFetchRequest:w,onFetchResponse:m,retryDelay:b,raw:g}=n;return({chain:x,retryCount:k,timeout:v})=>{let{batchSize:C=1e3,wait:W=0}="object"==typeof a?a:{},I=n.retryCount??k,O=v??n.timeout??1e4,_=e||x?.rpcUrls.default.http[0];if(!_)throw new r.f;let T=l(_,{fetchFn:i,fetchOptions:s,maxResponseBodySize:u,onRequest:w,onResponse:m,timeout:O});return(0,p.f)({key:c,methods:f,name:y,async request({method:e,params:r},n){let i={method:e,params:r},s=n?.signal?{signal:n.signal}:void 0,{schedule:l}=(0,o.f)({id:`${_}.${function(e){if(!e)return"default";let t=h.get(e);if(void 0!==t)return t;let r=d++;return h.set(e,r),r}(n?.signal)}`,wait:W,shouldSplitBatch:e=>e.length>C,fn:e=>T.request({body:e,fetchOptions:s}),sort:(e,t)=>e.id-t.id}),c=async e=>a?l(e):[await T.request({body:e,fetchOptions:s})],[{error:u,result:p}]=await c(i).catch(e=>{if(g&&e instanceof t.V)return[{error:e.cause,result:void 0}];throw e});if(g)return{error:u,result:p};if(u)throw new t.V({body:i,error:u,url:_});return p},retryCount:I,retryDelay:b,timeout:O,type:"http"},{fetchOptions:s,url:_})}}],37810)},88518,e=>{var t=e.i(90210);class r extends t.f{constructor(){super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",{docsPath:"/docs/clients/intro",name:"UrlRequiredError"})}}e.s(["f",0,r])},35685,70477,e=>{var t=e.i(63742),r=e.i(51448),o=e.i(42444),n=e.i(41453),a=e.i(6766),i=e.i(56902),s=e.i(79317),l=e.i(5868),c=e.i(14635),u=e.i(36111),p=e.i(13676);let d="/docs/contract/decodeEventLog";function h(e){let{abi:t,data:r,strict:o,topics:n}=e,i=o??!0,[h,...f]=n;if(!h)throw new s.R({docsPath:d});let y=t.find(e=>"event"===e.type&&h===(0,a.f)((0,p.r)(e)));if(!(y&&"name"in y)||"event"!==y.type)throw new s.u(h,{docsPath:d});let{name:w,inputs:m}=y,b=m?.some(e=>!("name"in e&&e.name)),g=b?[]:{},x=m.map((e,t)=>[e,t]).filter(([e])=>"indexed"in e&&e.indexed),k=[];for(let e=0;e<x.length;e++){let[t,r]=x[e],o=f[e];if(!o){if(i)throw new s.s({abiItem:y,param:t});k.push([t,r]);continue}g[b?r:t.name||r]=function({param:e,value:t}){return"string"===e.type||"bytes"===e.type||"tuple"===e.type||e.type.match(/^(.*)\[(\d+)?\]$/)?t:((0,u.f)([e],t)||[])[0]}({param:t,value:o})}let v=m.filter(e=>!("indexed"in e&&e.indexed)),C=i?v:[...k.map(([e])=>e),...v];if(C.length>0){if(r&&"0x"!==r)try{let e=(0,u.f)(C,r);if(e){let t=0;if(!i)for(let[r,o]of k)g[b?o:r.name||o]=e[t++];if(b)for(let r=0;r<m.length;r++)void 0===g[r]&&t<e.length&&(g[r]=e[t++]);else for(let r=0;r<v.length;r++)g[v[r].name]=e[t++]}}catch(e){if(i){if(e instanceof s.D||e instanceof l.n)throw new s.t({abiItem:y,data:r,params:C,size:(0,c.f)(r)});throw e}}else if(i)throw new s.t({abiItem:y,data:"0x",params:C,size:0})}return{eventName:w,args:Object.values(g).length>0?g:void 0}}e.s(["f",0,h],70477),e.s(["f",0,function(e){let{abi:s,args:l,logs:c,strict:u=!0}=e,p=(()=>{if(e.eventName)return Array.isArray(e.eventName)?e.eventName:[e.eventName]})(),d=s.filter(e=>"event"===e.type).map(e=>({abi:e,selector:(0,a.f)(e)}));return c.map(e=>{let a,s,c="string"==typeof e.blockNumber?(0,o.f)(e):e,f=d.filter(e=>c.topics[0]===e.selector);if(0===f.length)return null;for(let e of f)try{a=h({...c,abi:[e.abi],strict:!0}),s=e;break}catch{}if(!a&&!u){s=f[0];try{a=h({data:c.data,topics:c.topics,abi:[s.abi],strict:!1})}catch{let e=s.abi.inputs?.some(e=>!("name"in e&&e.name));a={eventName:s.abi.name,args:e?[]:{}}}}return a&&s&&(!p||p.includes(a.eventName))&&function(e){let{args:o,inputs:a,matchArgs:s,topics:l}=e;if(!s)return!0;if(!o)return!1;let c=a.filter(e=>e.indexed).slice(0,l.length-1);function u(e,o,a){try{if("address"===e.type)return(0,t.f)(o,a);if(c.includes(e)&&("string"===e.type||"bytes"===e.type)){let t="string"===e.type?(0,r.T)(o):(0,r.D)(o);return(0,n.f)(t)===a}if("string"==typeof o&&"string"==typeof a&&i.h.test(e.type))return o.toLowerCase()===a.toLowerCase();return o===a}catch{return!1}}return Array.isArray(o)&&Array.isArray(s)?s.every((e,t)=>{if(null==e)return!0;let r=a[t];return!!r&&(Array.isArray(e)?e:[e]).some(e=>u(r,e,o[t]))}):!("object"!=typeof o||Array.isArray(o)||"object"!=typeof s||Array.isArray(s))&&Object.entries(s).every(([e,t])=>{if(null==t)return!0;let r=a.find(t=>t.name===e);return!!r&&(Array.isArray(t)?t:[t]).some(t=>u(r,t,o[e]))})}({args:a.args,inputs:s.abi.inputs,matchArgs:l,topics:c.topics})?{...a,...c}:null}).filter(Boolean)}],35685)},59899,74865,e=>{var t=e.i(84851),r=e.i(52521),o=e.i(79317),n=e.i(12322),a=e.i(28),i=e.i(36111),s=e.i(13676);function l(e){let{abi:t,data:r}=e,l=(0,n.M)(r,0,4),c=t.find(e=>"function"===e.type&&l===(0,a.f)((0,s.r)(e)));if(!c)throw new o.N(l,{docsPath:"/docs/contract/decodeFunctionData"});return{functionName:c.name,args:"inputs"in c&&c.inputs&&c.inputs.length>0?(0,i.f)(c.inputs,(0,n.M)(r,4)):void 0}}e.s(["f",0,l],74865);var c=e.i(66222),u=e.i(28173),p=e.i(90446);let d="/docs/contract/encodeErrorResult";function h(e){let{abi:t,errorName:r,args:n}=e,i=t[0];if(r){let e=(0,p.f)({abi:t,args:n,name:r});if(!e)throw new o.k(r,{docsPath:d});i=e}if("error"!==i.type)throw new o.k(void 0,{docsPath:d});let l=(0,s.r)(i),h=(0,a.f)(l),f="0x";if(n&&n.length>0){if(!i.inputs)throw new o.A(i.name,{docsPath:d});f=(0,u.N)(i.inputs,n)}return(0,c.s)([h,f])}let f="/docs/contract/encodeFunctionResult",y="x-batch-gateway:true";async function w(e){let{data:n,ccipRequest:a}=e,{args:[i]}=l({abi:t.p,data:n}),s=[],c=[];return await Promise.all(i.map(async(e,o)=>{try{c[o]=e.urls.includes(y)?await w({data:e.data,ccipRequest:a}):await a(e),s[o]=!1}catch(e){var n;s[o]=!0,c[o]="HttpRequestError"===(n=e).name&&n.status?h({abi:t.p,errorName:"HttpError",args:[n.status,n.shortMessage]}):h({abi:[r.T],errorName:"Error",args:["shortMessage"in n?n.shortMessage:n.message]})}})),function(e){let{abi:t,functionName:r,result:n}=e,a=t[0];if(r){let e=(0,p.f)({abi:t,name:r});if(!e)throw new o.$(r,{docsPath:f});a=e}if("function"!==a.type)throw new o.$(void 0,{docsPath:f});if(!a.outputs)throw new o.Y(a.name,{docsPath:f});let i=(()=>{if(0===a.outputs.length)return[];if(1===a.outputs.length)return[n];if(Array.isArray(n))return n;throw new o.w(n)})();return(0,u.N)(a.outputs,i)}({abi:t.p,functionName:"query",result:[s,c]})}e.s(["V",0,w,"o",0,y],59899)},42444,e=>{e.s(["f",0,function(e,{args:t,eventName:r}={}){return{...e,blockHash:e.blockHash?e.blockHash:null,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,blockTimestamp:e.blockTimestamp?BigInt(e.blockTimestamp):null===e.blockTimestamp?null:void 0,logIndex:e.logIndex?Number(e.logIndex):null,transactionHash:e.transactionHash?e.transactionHash:null,transactionIndex:e.transactionIndex?Number(e.transactionIndex):null,...r?{args:t,eventName:r}:{}}}])},32701,e=>{var t=e.i(58013),r=e.i(32844);let o={"0x0":"legacy","0x1":"eip2930","0x2":"eip1559","0x3":"eip4844","0x4":"eip7702"};function n(e,r){let n={...e,blockHash:e.blockHash?e.blockHash:null,blockNumber:e.blockNumber?BigInt(e.blockNumber):null,...null!=e.blockTimestamp&&{blockTimestamp:BigInt(e.blockTimestamp)},chainId:e.chainId?(0,t.T)(e.chainId):void 0,gas:e.gas?BigInt(e.gas):void 0,gasPrice:e.gasPrice?BigInt(e.gasPrice):void 0,maxFeePerBlobGas:e.maxFeePerBlobGas?BigInt(e.maxFeePerBlobGas):void 0,maxFeePerGas:e.maxFeePerGas?BigInt(e.maxFeePerGas):void 0,maxPriorityFeePerGas:e.maxPriorityFeePerGas?BigInt(e.maxPriorityFeePerGas):void 0,nonce:e.nonce?(0,t.T)(e.nonce):void 0,to:e.to?e.to:null,transactionIndex:e.transactionIndex?Number(e.transactionIndex):null,type:e.type?o[e.type]:void 0,typeHex:e.type?e.type:void 0,value:e.value?BigInt(e.value):void 0,v:e.v?BigInt(e.v):void 0};return e.authorizationList&&(n.authorizationList=e.authorizationList.map(e=>({address:e.address,chainId:Number(e.chainId),nonce:Number(e.nonce),r:e.r,s:e.s,yParity:Number(e.yParity)}))),n.yParity=(()=>{if(e.yParity)return Number(e.yParity);if("bigint"==typeof n.v){if(0n===n.v||27n===n.v)return 0;if(1n===n.v||28n===n.v)return 1;if(n.v>=35n)return+(n.v%2n===0n)}})(),"legacy"===n.type&&(delete n.accessList,delete n.maxFeePerBlobGas,delete n.maxFeePerGas,delete n.maxPriorityFeePerGas,delete n.yParity),"eip2930"===n.type&&(delete n.maxFeePerBlobGas,delete n.maxFeePerGas,delete n.maxPriorityFeePerGas),"eip1559"===n.type&&delete n.maxFeePerBlobGas,n}let a=(0,r.f)("transaction",n);e.s(["K",0,a,"F",0,n,"g",0,o])},91798,73806,e=>{var t=e.i(5826);async function r(e,{signal:o}={}){return new Promise((r,n)=>{if(o?.aborted)return void n((0,t.l)(o));let a=()=>o?.removeEventListener("abort",s),i=setTimeout(()=>{a(),r()},Math.min(e,0x7fffffff)),s=()=>{clearTimeout(i),a(),n((0,t.l)(o))};o?.addEventListener("abort",s,{once:!0})})}e.s(["f",0,r],73806),e.s(["f",0,function(e,{delay:o=100,retryCount:n=2,shouldRetry:a=()=>!0,signal:i}={}){return new Promise((s,l)=>{let c=()=>l((0,t.l)(i));i?.addEventListener("abort",c,{once:!0});let u=async({count:c=0}={})=>{if(i?.aborted)return void l((0,t.l)(i));let p=async({error:e})=>{let t="function"==typeof o?o({count:c,error:e}):o;if(t)try{await r(t,{signal:i})}catch(e){l(e);return}return u({count:c+1})};try{let t=await e();s(t)}catch(e){if(i?.aborted)return void l((0,t.l)(i));if((0,t.c)(e))return void l(e);if(c<n&&await a({count:c,error:e}))return p({error:e});l(e)}};u().catch(l).finally(()=>i?.removeEventListener("abort",c))})}],91798)},66923,e=>{var t=e.i(5826);e.s(["f",0,function(e,{errorInstance:r=Error("timed out"),timeout:o,signal:n}){return new Promise((a,i)=>{(async()=>{let s,l=new AbortController;try{o>0&&(s=setTimeout(()=>{n?l.abort():i(r)},o)),a(await e({signal:l?.signal||null}))}catch(e){if(l?.signal.aborted&&(0,t.c)(e))return void i(r);i(e)}finally{clearTimeout(s)}})()})}])},3547,55601,e=>{var t=e.i(41453),r=e.i(66222),o=e.i(14635),n=e.i(92471);e.s(["f",0,function(e,a){let i,s;return(0,t.f)((i="string"==typeof e?(0,n.B)(e):"string"==typeof e.raw?e.raw:(0,n.v)(e.raw),s=(0,n.B)(`\x19Ethereum Signed Message:
${(0,o.f)(i)}`),(0,r.w)([s,i])),a)}],3547);var a=e.i(28173),i=e.i(72938);function s({data:e,primaryType:r,types:o}){let i=function e({data:r,primaryType:o,types:i}){let s=[{type:"bytes32"}],l=[function({primaryType:e,types:r}){let o=(0,n.g)(function({primaryType:e,types:t}){let r="",o=function e({primaryType:t,types:r},o=new Set){let n=t.replace(/(\[[0-9]*\])+$/,"");if(o.has(n)||void 0===r[n])return o;for(let t of(o.add(n),r[n]))e({primaryType:t.type,types:r},o);return o}({primaryType:e,types:t});for(let n of(o.delete(e),[e,...Array.from(o).sort()]))r+=`${n}(${t[n].map(({name:e,type:t})=>`${t} ${e}`).join(",")})`;return r}({primaryType:e,types:r}));return(0,t.f)(o)}({primaryType:o,types:i})];for(let c of i[o]){let[o,u]=function r({types:o,name:i,type:s,value:l}){if(void 0!==o[s])return[{type:"bytes32"},(0,t.f)(e({data:l,primaryType:s,types:o}))];if("bytes"===s)return[{type:"bytes32"},(0,t.f)(l)];if("string"===s)return[{type:"bytes32"},(0,t.f)((0,n.g)(l))];if(s.lastIndexOf("]")===s.length-1){let e=s.slice(0,s.lastIndexOf("[")),n=l.map(t=>r({name:i,type:e,types:o,value:t}));return[{type:"bytes32"},(0,t.f)((0,a.N)(n.map(([e])=>e),n.map(([,e])=>e)))]}return[{type:s},l]}({types:i,name:c.name,type:c.type,value:r[c.name]});s.push(o),l.push(u)}return(0,a.N)(s,l)}({data:e,primaryType:r,types:o});return(0,t.f)(i)}e.s(["f",0,function(e){let{domain:o={},message:n,primaryType:a}=e,l={EIP712Domain:(0,i.m)({domain:o}),...e.types};(0,i.N)({domain:o,message:n,primaryType:a,types:l});let c=["0x1901"];return o&&c.push(function({domain:e,types:t}){return s({data:e,primaryType:"EIP712Domain",types:t})}({domain:o,types:l})),"EIP712Domain"!==a&&c.push(s({data:n,primaryType:a,types:l})),(0,t.f)((0,r.w)(c))}],55601)},72938,e=>{var t=e.i(79317),r=e.i(97234),o=e.i(76547),n=e.i(90210);class a extends n.f{constructor({domain:e}){super(`Invalid domain "${(0,o.f)(e)}".`,{metaMessages:["Must be a valid EIP-712 domain."]})}}class i extends n.f{constructor({primaryType:e,types:t}){super(`Invalid primary type \`${e}\` must be one of \`${JSON.stringify(Object.keys(t))}\`.`,{docsPath:"/api/glossary/Errors#typeddatainvalidprimarytypeerror",metaMessages:["Check that the primary type is a key in `types`."]})}}class s extends n.f{constructor({type:e}){super(`Struct type "${e}" is invalid.`,{metaMessages:['Struct type must contain only letters, digits, "_" and "$", and must not be a Solidity type.'],name:"InvalidStructTypeError"})}}class l extends n.f{constructor({type:e}){let t=e.replace(/^(u?int)/,"$&256");super(`Type "${e}" is not a valid EIP-712 type.`,{metaMessages:[`Use "${t}" instead.`],name:"InvalidTypedDataTypeError"})}}var c=e.i(70309),u=e.i(14635),p=e.i(92471),d=e.i(56902);e.s(["m",0,function({domain:e}){return["string"==typeof e?.name&&{name:"name",type:"string"},"string"==typeof e?.version&&{name:"version",type:"string"},("number"==typeof e?.chainId||"bigint"==typeof e?.chainId)&&{name:"chainId",type:"uint256"},e?.verifyingContract&&{name:"verifyingContract",type:"address"},e?.salt&&{name:"salt",type:"bytes32"}].filter(Boolean)},"f",0,function(e){let{domain:t,message:r,primaryType:n,types:a}=e,i=(e,t)=>{let r={...t};for(let t of e){let{name:e,type:o}=t;"address"===o&&(r[e]=r[e].toLowerCase())}return r},s=a.EIP712Domain&&t?i(a.EIP712Domain,t):{},l=(()=>{if("EIP712Domain"!==n)return i(a[n],r)})();return(0,o.f)({domain:s,message:l,primaryType:n,types:a})},"N",0,function(e){let{domain:o,message:n,primaryType:h,types:f}=e,y=(e,o)=>{for(let n of e){let{name:e,type:a}=n,i=o[e],s=a.replace(/(\[[0-9]*\])+$/,"");if("int"===s||"uint"===s)throw new l({type:a});let h=a.match(d.x);if(h&&("number"==typeof i||"bigint"==typeof i)){let[e,t,r]=h;(0,p.N)(i,{signed:"int"===t,size:Number.parseInt(r,10)/8})}if("address"===a&&"string"==typeof i&&!(0,c.f)(i))throw new r.f({address:i});let w=a.match(d.h);if(w){let[e,r]=w;if(r&&(0,u.f)(i)!==Number.parseInt(r,10))throw new t.M({expectedSize:Number.parseInt(r,10),givenSize:(0,u.f)(i)})}let m=f[a];m&&y(m,i)}};for(let e of Object.keys(f)){var w=e;if(!/^[A-Za-z0-9_$]+$/.test(w)||"address"===w||"bool"===w||"string"===w||/^(u?int|bytes)[0-9]*$/.test(w))throw new s({type:w})}if(f.EIP712Domain&&o){if("object"!=typeof o)throw new a({domain:o});y(f.EIP712Domain,o)}if("EIP712Domain"!==h)if(f[h])y(f[h],n);else throw new i({primaryType:h,types:f})}],72938)},72634,e=>{let t,r=256;e.s(["f",0,function(e=11){if(!t||r+e>512){t="",r=0;for(let e=0;e<256;e++)t+=(256+256*Math.random()|0).toString(16).substring(1)}return t.substring(r,r+++e)}])},57393,e=>{let t={wei:0,gwei:9,szabo:12,finney:15,ether:18};function r(e,t=0){if(!Number.isInteger(t)||t<0)throw new n({decimals:t});let o=e.toString(),a=o.startsWith("-");a&&(o=o.slice(1));let[i,s]=[(o=o.padStart(t,"0")).slice(0,o.length-t),o.slice(o.length-t)];return s=s.replace(/(0+)$/,""),`${a?"-":""}${i||"0"}${s?`.${s}`:""}`}class o extends Error{constructor({value:e}){super(`Value \`${e}\` is not a valid decimal number.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Value.InvalidDecimalNumberError"})}}class n extends Error{constructor({decimals:e}){super(`\`decimals\` must be a non-negative integer. Got \`${e}\`.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Value.InvalidDecimalsError"})}}e.s(["R",0,r,"i",0,function(e,o="wei"){return r(e,t.ether-t[o])},"C",0,function(e,o="wei"){return r(e,t.gwei-t[o])},"f",0,function(e,t=0){if(!Number.isInteger(t)||t<0)throw new n({decimals:t});if(!/^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(e))throw new o({value:e});let[r="",a="0"]=e.split("."),i=r.startsWith("-");if(i&&(r=r.slice(1)),""===r&&(r="0"),a=a.replace(/(0+)$/,""),0===t)a.length>0&&Number.parseInt(a[0],10)>=5&&(r=`${BigInt(r)+1n}`),a="";else if(a.length>t){let e=a.slice(0,t);if(Number.parseInt(a.slice(t,t+1),10)>=5){let o=function(e){let t=e.split(""),r=t.length-1;for(;r>=0;){let e=Number.parseInt(t[r],10)+1;if(e<10)return t[r]=String(e),t.join("");t[r]="0",r--}return`1${t.join("")}`}(e);o.length>t?(a=o.slice(1),r=`${BigInt(r)+1n}`):a=o}else a=e}else a=a.padEnd(t,"0");return BigInt(`${i?"-":""}${r}${a}`)}])},14989,e=>{var t=e.i(57393);e.s(["f",0,function(e,r){return t.R(e,r)}])},41838,e=>{var t=e.i(14989),r=e.i(58013),o=e.i(75549),n=e.i(84146),a=e.i(74360);let i={ether:-18,gwei:-9};function s(e){return"number"==typeof e?e:"wei"===e?0:Math.abs(i[e])}var l=e.i(43011);async function c(e,i){let{address:l,blockNumber:c,blockTag:p,chainId:d,token:h,unit:f="ether"}=i;if(h)try{return await u(e,{balanceAddress:l,chainId:d,symbolType:"string",tokenAddress:h})}catch(t){if("ContractFunctionExecutionError"===t.name){let t=await u(e,{balanceAddress:l,chainId:d,symbolType:"bytes32",tokenAddress:h}),n=(0,r.m)((0,o.f)(t.symbol,{dir:"right"}));return{...t,symbol:n}}throw t}let y=e.getClient({chainId:d}),w=(0,a.f)(y,n.f,"getBalance"),m=await w(c?{address:l,blockNumber:c}:{address:l,blockTag:p}),b=e.chains.find(e=>e.id===d)??y.chain;return{decimals:b.nativeCurrency.decimals,formatted:(0,t.f)(m,s(f)),symbol:b.nativeCurrency.symbol,value:m}}async function u(e,r){let{balanceAddress:o,chainId:n,symbolType:a,tokenAddress:i,unit:c}=r,u={abi:[{type:"function",name:"balanceOf",stateMutability:"view",inputs:[{type:"address"}],outputs:[{type:"uint256"}]},{type:"function",name:"decimals",stateMutability:"view",inputs:[],outputs:[{type:"uint8"}]},{type:"function",name:"symbol",stateMutability:"view",inputs:[],outputs:[{type:a}]}],address:i},[p,d,h]=await (0,l.f)(e,{allowFailure:!1,contracts:[{...u,functionName:"balanceOf",args:[o],chainId:n},{...u,functionName:"decimals",chainId:n},{...u,functionName:"symbol",chainId:n}]}),f=(0,t.f)(p??"0",s(c??d));return{decimals:d,formatted:f,symbol:h,value:p}}var p=e.i(12557),d=e.i(95634),h=e.i(6794),f=e.i(80101);e.s(["f",0,function(e={}){let{address:t,query:r={}}=e,o=(0,f.f)(e),n=(0,h.f)({config:o}),a=function(e,t={}){return{async queryFn({queryKey:t}){let{address:r,scopeKey:o,...n}=t[1];if(!r)throw Error("address is required");return await c(e,{...n,address:r})??null},queryKey:function(e={}){return["balance",(0,p.f)(e)]}(t)}}(o,{...e,chainId:e.chainId??n}),i=!!(t&&(r.enabled??!0));return(0,d.f)({...r,...a,enabled:i})}],41838)},68995,e=>{var t=e.i(37207);function r(e,o={}){let n=function(e,t={}){try{return e.getClient(t)}catch{return}}(e,o);return n?.extend(t.f)}var o=e.i(47561),n=e.i(80101);e.s(["f",0,function(e={}){let t=(0,n.f)(e);return(0,o.useSyncExternalStoreWithSelector)(e=>(function(e,t){let{onChange:o}=t;return e.subscribe(()=>r(e),o,{equalityFn:(e,t)=>e?.uid===t?.uid})})(t,{onChange:e}),()=>r(t,e),()=>r(t,e),e=>e,(e,t)=>e?.uid===t?.uid)}],68995)},29619,e=>{var t=e.i(57913);let r={width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};e.s(["_",0,()=>(0,t.jsx)("svg",{...r,children:(0,t.jsx)("path",{d:"M5 12l5 5L20 7"})}),"T",0,()=>(0,t.jsx)("svg",{...r,children:(0,t.jsx)("path",{d:"M7 7l10 10M17 7L7 17"})}),"J",0,({size:e=18})=>(0,t.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"})}),"R",0,()=>(0,t.jsxs)("svg",{...r,children:[(0,t.jsx)("path",{d:"M12 7v6"}),(0,t.jsx)("path",{d:"M12 17h.01"})]})])}],33506,(e,t,r)=>{t.exports=e.r(9755)}]);