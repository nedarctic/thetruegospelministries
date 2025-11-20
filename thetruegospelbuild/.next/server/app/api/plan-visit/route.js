(()=>{var e={};e.id=341,e.ids=[341],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},1630:e=>{"use strict";e.exports=require("http")},1645:e=>{"use strict";e.exports=require("net")},1820:e=>{"use strict";e.exports=require("os")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3371:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{patchFetch:()=>p,routeModule:()=>c,serverHooks:()=>m,workAsyncStorage:()=>l,workUnitAsyncStorage:()=>d});var i=r(6559),o=r(8088),a=r(7719),u=r(4291),n=e([u]);u=(n.then?(await n)():n)[0];let c=new i.AppRouteRouteModule({definition:{kind:o.RouteKind.APP_ROUTE,page:"/api/plan-visit/route",pathname:"/api/plan-visit",filename:"route",bundlePath:"app/api/plan-visit/route"},resolvedPagePath:"/home/ubuntu22/thetruegospelministries/src/app/api/plan-visit/route.tsx",nextConfigOutput:"standalone",userland:u}),{workAsyncStorage:l,workUnitAsyncStorage:d,serverHooks:m}=c;function p(){return(0,a.patchFetch)({workAsyncStorage:l,workUnitAsyncStorage:d})}s()}catch(e){s(e)}})},3873:e=>{"use strict";e.exports=require("path")},4075:e=>{"use strict";e.exports=require("zlib")},4291:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.r(t),r.d(t,{POST:()=>p});var i=r(2190),o=r(8666),a=r(3870),u=r(9526),n=e([o]);async function p(e){try{let{name:t,email:r,phone:s,message:n}=await e.json();if(!t||!r||!n)return i.NextResponse.json({error:"Name, email, and message are required."},{status:400});let p=`
      CREATE TABLE IF NOT EXISTS VisitRequests (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        message TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;await o.A.query(p);let c=(0,a.A)(),l=`
      INSERT INTO VisitRequests (id, name, email, phone, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `,d=await o.A.query(l,[c,t,r,s||null,n]),m=u.createTransport({host:"mail.thetruegospelministries.org",port:465,secure:!0,auth:{user:"connect@thetruegospelministries.org",pass:"puJcmW,KDDoN65V8"}});return await m.sendMail({from:'"The True Gospel Ministries" <visits@thetruegospelministries.org>',to:r,subject:"\uD83D\uDE4F Your Visit Request Has Been Received",text:`Hello ${t},

Thank you for letting us know you're planning a visit! We’re honored and excited to welcome you.

We'll review your message and reach out soon if needed.

God bless,
True Gospel Ministries`}),await m.sendMail({from:'"The True Gospel Ministries" <visits@thetruegospelministries.org>',to:["admin@thetruegospelministries.org","justkimtai@gmail.com"],subject:`📥 New Visit Request from ${t}`,text:`A new visit request has been submitted:

Name: ${t}
Email: ${r}
Phone: ${s||"Not provided"}
Message:
${n}

Please follow up as needed.`}),i.NextResponse.json({success:!0,data:d.rows[0]})}catch(e){return console.error("Visit request error:",e),i.NextResponse.json({error:"An error occurred while processing your request."},{status:500})}}o=(n.then?(await n)():n)[0],s()}catch(e){s(e)}})},4631:e=>{"use strict";e.exports=require("tls")},4735:e=>{"use strict";e.exports=require("events")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},4939:e=>{"use strict";e.exports=import("pg")},5511:e=>{"use strict";e.exports=require("crypto")},5591:e=>{"use strict";e.exports=require("https")},6487:()=>{},7366:e=>{"use strict";e.exports=require("dns")},7910:e=>{"use strict";e.exports=require("stream")},8335:()=>{},8354:e=>{"use strict";e.exports=require("util")},8666:(e,t,r)=>{"use strict";r.a(e,async(e,s)=>{try{r.d(t,{A:()=>a});var i=r(4939),o=e([i]);let a=new(i=(o.then?(await o)():o)[0]).Pool({user:"thetrueg_admin",host:"localhost",database:"thetrueg_db",password:"JVEcxi?@mv%^y)6B",port:5432});s()}catch(e){s(e)}})},9021:e=>{"use strict";e.exports=require("fs")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9551:e=>{"use strict";e.exports=require("url")},9646:e=>{"use strict";e.exports=require("child_process")}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[447,580,165],()=>r(3371));module.exports=s})();