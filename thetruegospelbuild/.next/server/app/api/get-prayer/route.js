(()=>{var e={};e.id=854,e.ids=[854],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},1630:e=>{"use strict";e.exports=require("http")},1645:e=>{"use strict";e.exports=require("net")},1820:e=>{"use strict";e.exports=require("os")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},3732:(e,r,t)=>{"use strict";t.a(e,async(e,s)=>{try{t.r(r),t.d(r,{POST:()=>p});var i=t(2190),a=t(8666),u=t(3870),o=t(9526),n=e([a]);async function p(e){try{let{name:r,email:t,prayerRequest:s}=await e.json();if(!r||!t||!s)return i.NextResponse.json({message:"Missing required fields."},{status:400});let n=`
      CREATE TABLE IF NOT EXISTS PrayerRequests (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        prayerRequest TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;await a.A.query(n);let p=(0,u.A)(),c=`
      INSERT INTO PrayerRequests (id, name, email, prayerRequest)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `,l=await a.A.query(c,[p,r,t,s]),d=o.createTransport({host:"mail.thetruegospelministries.org",port:465,secure:!0,auth:{user:"connect@thetruegospelministries.org",pass:"puJcmW,KDDoN65V8"}});return await d.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:t,subject:"We've Received Your Prayer Request",text:`Hello ${r},

Thank you for submitting your prayer request. We stand with you in faith and will be lifting your request before God.

Prayer Request: ${s}

Grace and Peace,
The True Gospel Ministries
`}),await d.sendMail({from:'"The True Gospel Ministries" <connect@thetruegospelministries.org>',to:["admin@thetruegospelministries.org","justkimtai@gmail.com"],subject:`📥 New Prayer Request - ${r}`,text:`A new prayer request was received.

Name: ${r}
Email: ${t}
Prayer Request: ${s}

- TGM Server
`}),i.NextResponse.json({success:!0,data:l.rows[0]})}catch(e){return console.error("Get Prayer API Error:",e),i.NextResponse.json({error:"Internal Server Error"},{status:500})}}a=(n.then?(await n)():n)[0],s()}catch(e){s(e)}})},3873:e=>{"use strict";e.exports=require("path")},4075:e=>{"use strict";e.exports=require("zlib")},4631:e=>{"use strict";e.exports=require("tls")},4735:e=>{"use strict";e.exports=require("events")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},4939:e=>{"use strict";e.exports=import("pg")},5511:e=>{"use strict";e.exports=require("crypto")},5591:e=>{"use strict";e.exports=require("https")},6487:()=>{},7043:(e,r,t)=>{"use strict";t.a(e,async(e,s)=>{try{t.r(r),t.d(r,{patchFetch:()=>p,routeModule:()=>c,serverHooks:()=>x,workAsyncStorage:()=>l,workUnitAsyncStorage:()=>d});var i=t(6559),a=t(8088),u=t(7719),o=t(3732),n=e([o]);o=(n.then?(await n)():n)[0];let c=new i.AppRouteRouteModule({definition:{kind:a.RouteKind.APP_ROUTE,page:"/api/get-prayer/route",pathname:"/api/get-prayer",filename:"route",bundlePath:"app/api/get-prayer/route"},resolvedPagePath:"/home/ubuntu22/thetruegospelministries/src/app/api/get-prayer/route.ts",nextConfigOutput:"standalone",userland:o}),{workAsyncStorage:l,workUnitAsyncStorage:d,serverHooks:x}=c;function p(){return(0,u.patchFetch)({workAsyncStorage:l,workUnitAsyncStorage:d})}s()}catch(e){s(e)}})},7366:e=>{"use strict";e.exports=require("dns")},7910:e=>{"use strict";e.exports=require("stream")},8335:()=>{},8354:e=>{"use strict";e.exports=require("util")},8666:(e,r,t)=>{"use strict";t.a(e,async(e,s)=>{try{t.d(r,{A:()=>u});var i=t(4939),a=e([i]);let u=new(i=(a.then?(await a)():a)[0]).Pool({user:"thetrueg_admin",host:"localhost",database:"thetrueg_db",password:"JVEcxi?@mv%^y)6B",port:5432});s()}catch(e){s(e)}})},9021:e=>{"use strict";e.exports=require("fs")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},9551:e=>{"use strict";e.exports=require("url")},9646:e=>{"use strict";e.exports=require("child_process")}};var r=require("../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),s=r.X(0,[447,580,165],()=>t(7043));module.exports=s})();