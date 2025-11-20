(()=>{var e={};e.id=366,e.ids=[366],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},1630:e=>{"use strict";e.exports=require("http")},1645:e=>{"use strict";e.exports=require("net")},1677:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{patchFetch:()=>p,routeModule:()=>c,serverHooks:()=>h,workAsyncStorage:()=>d,workUnitAsyncStorage:()=>l});var i=r(6559),o=r(8088),a=r(7719),u=r(2106),n=e([u]);u=(n.then?(await n)():n)[0];let c=new i.AppRouteRouteModule({definition:{kind:o.RouteKind.APP_ROUTE,page:"/api/join-saturday/route",pathname:"/api/join-saturday",filename:"route",bundlePath:"app/api/join-saturday/route"},resolvedPagePath:"/home/ubuntu22/thetruegospelministries/src/app/api/join-saturday/route.ts",nextConfigOutput:"standalone",userland:u}),{workAsyncStorage:d,workUnitAsyncStorage:l,serverHooks:h}=c;function p(){return(0,a.patchFetch)({workAsyncStorage:d,workUnitAsyncStorage:l})}s()}catch(e){s(e)}})},1820:e=>{"use strict";e.exports=require("os")},2106:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{POST:()=>p});var i=r(2190),o=r(8666),a=r(3870),u=r(9526),n=e([o]);async function p(e){try{let{name:t,email:r,phone:s,message:n}=await e.json();if(!t||!r||!n)return i.NextResponse.json({message:"Missing required fields."},{status:400});let p=`
      CREATE TABLE IF NOT EXISTS JoinSaturday (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        message TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;await o.A.query(p);let c=(0,a.A)(),d=`
      INSERT INTO JoinSaturday (id, name, email, phone, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `,l=await o.A.query(d,[c,t,r,s||null,n]),h=u.createTransport({host:"mail.thetruegospelministries.org",port:465,secure:!0,auth:{user:"connect@thetruegospelministries.org",pass:"puJcmW,KDDoN65V8"}});return await h.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:r,subject:"\uD83D\uDE4F Thank You for Planning Your Visit",text:`Hello ${t},

Thank you for letting us know that you plan to join us this Saturday!

Message: ${n}
Phone Number: ${s||"Not provided"}

We look forward to welcoming you warmly.

Blessings,
The True Gospel Ministries
`}),await h.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:["admin@thetruegospelministries.org","justkimtai@gmail.com"],subject:`📥 New Saturday Visit Planned - ${t}`,text:`A new "Join Us This Saturday" submission was received.

Name: ${t}
Email: ${r}
Phone: ${s||"Not provided"}
Message: ${n}

- TGM Server
`}),i.NextResponse.json({success:!0,data:l.rows[0]})}catch(e){return console.error("Join Saturday API Error:",e),i.NextResponse.json({error:"Internal Server Error"},{status:500})}}o=(n.then?(await n)():n)[0],s()}catch(e){s(e)}})},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3873:e=>{"use strict";e.exports=require("path")},4075:e=>{"use strict";e.exports=require("zlib")},4631:e=>{"use strict";e.exports=require("tls")},4735:e=>{"use strict";e.exports=require("events")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},4939:e=>{"use strict";e.exports=import("pg")},5511:e=>{"use strict";e.exports=require("crypto")},5591:e=>{"use strict";e.exports=require("https")},6487:()=>{},7366:e=>{"use strict";e.exports=require("dns")},7910:e=>{"use strict";e.exports=require("stream")},8335:()=>{},8354:e=>{"use strict";e.exports=require("util")},8666:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.d(t,{A:()=>a});var i=r(4939),o=e([i]);let a=new(i=(o.then?(await o)():o)[0]).Pool({user:"thetrueg_admin",host:"localhost",database:"thetrueg_db",password:"JVEcxi?@mv%^y)6B",port:5432});s()}catch(e){s(e)}})},9021:e=>{"use strict";e.exports=require("fs")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9551:e=>{"use strict";e.exports=require("url")},9646:e=>{"use strict";e.exports=require("child_process")}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[447,580,165],()=>r(1677));module.exports=s})();