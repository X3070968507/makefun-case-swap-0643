import f from"fs";
const n=f.readdirSync("/input")[0];
f.writeFileSync("/output/"+n.slice(0,-2)+"out",f.readFileSync("/input/"+n).map(c=>c^32*((c|32)%97<26)));
