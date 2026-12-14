let publicAssetPaths={};
async function ensureEmbeddedAssets(keys=Object.keys(D.assets)){
 const pending=[...new Set(keys)].filter(k=>D.assets[k]&&!asset(k).startsWith('data:'));
 let at=0;async function worker(){while(at<pending.length){const key=pending[at++],url=D.assets[key];publicAssetPaths[key]=url;const response=await fetch(url);if(!response.ok)throw Error('图片读取失败：'+key);const blob=await response.blob();D.assets[key]=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});}}
 await Promise.all(Array.from({length:Math.min(6,pending.length)},worker));
}
