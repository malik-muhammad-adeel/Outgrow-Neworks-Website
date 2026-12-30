export function mountEngine(canvas: HTMLCanvasElement, selected: () => number) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
  if (!gl) throw new Error('WebGL unavailable');
  const vertex = gl.createShader(gl.VERTEX_SHADER)!;
  gl.shaderSource(vertex, `attribute vec3 position; uniform float angle; uniform float tilt; uniform float aspect; uniform float forward; varying float depth; varying float sweep; void main(){ float c=cos(angle),s=sin(angle); vec3 p=vec3(c*position.x+s*position.z,position.y,-s*position.x+c*position.z); p=vec3(p.x,cos(tilt)*p.y-sin(tilt)*p.z,sin(tilt)*p.y+cos(tilt)*p.z); p.z+=forward; depth=p.z; sweep=atan(position.y,position.x); float z=7.0-p.z; gl_Position=vec4(p.x*3.1/aspect,p.y*3.1,z-0.2,z); }`); gl.compileShader(vertex);
  const fragment = gl.createShader(gl.FRAGMENT_SHADER)!;
  gl.shaderSource(fragment, `precision mediump float; uniform vec3 color; uniform float pulse; varying float depth; varying float sweep; void main(){float highlight=max(0.0,1.0-abs(sin((sweep-pulse)*0.5))*14.0); gl_FragColor=vec4(color*(0.7+0.15*depth)+vec3(highlight*0.15),1.0);}`); gl.compileShader(fragment);
  const program = gl.createProgram()!; gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment); throw new Error('WebGL initialization failed'); }
  gl.useProgram(program); gl.enable(gl.DEPTH_TEST);
  const position = gl.getAttribLocation(program, 'position'); gl.enableVertexAttribArray(position);
  const angle = gl.getUniformLocation(program, 'angle'), aspect = gl.getUniformLocation(program, 'aspect'), color = gl.getUniformLocation(program, 'color');
  const forward=gl.getUniformLocation(program,'forward'), pulse=gl.getUniformLocation(program,'pulse');
  const tilt = gl.getUniformLocation(program, 'tilt');
  let yaw = .2, pitch = 0, manipulated = false;
  const buffers: WebGLBuffer[] = [];
  function geometry(points: number[]) { const buffer = gl!.createBuffer()!; buffers.push(buffer); gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer); gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(points), gl!.STATIC_DRAW); return { buffer, count: points.length / 3 }; }
  const rings = Array.from({ length: 4 }, (_, i) => {
    const points: number[] = [], radius = 1.25 + i * .28, a = .35 + i * .55, b = i * .65;
    const point = (u: number, v: number) => { const r=radius+.024*Math.cos(v), x=r*Math.cos(u), y=r*Math.sin(u), z=.024*Math.sin(v); const yy=y*Math.cos(a)-z*Math.sin(a), zz=y*Math.sin(a)+z*Math.cos(a); return [x*Math.cos(b)+zz*Math.sin(b),yy,-x*Math.sin(b)+zz*Math.cos(b)]; };
    for(let j=0;j<96;j++) for(let k=0;k<6;k++){const u=j/96*Math.PI*2,v=k/6*Math.PI*2,du=Math.PI*2/96,dv=Math.PI*2/6; points.push(...point(u,v),...point(u+du,v),...point(u+du,v+dv),...point(u,v),...point(u+du,v+dv),...point(u,v+dv));}
    return geometry(points);
  });
  const logoPaths = [[[0,43],[558,43],[763,249],[763,752]],[[0,222],[460,222],[598,360],[598,752]],[[0,382],[326,382],[429,485],[429,752]]];
  const bars = logoPaths.flatMap(points => points.slice(1).map((end,index) => {
    const start=points[index], dx=end[0]-start[0], dy=end[1]-start[1], length=Math.hypot(dx,dy), nx=-dy/length*34,ny=dx/length*34;
    const plane=[[start[0]+nx,start[1]+ny],[end[0]+nx,end[1]+ny],[end[0]-nx,end[1]-ny],[start[0]-nx,start[1]-ny]];
    const vertices=[-.09,.09].flatMap(z=>plane.map(([x,y])=>[(x-400)*.0015,(376-y)*.0015,z]));
    return geometry([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,3,2,6,3,6,7,1,5,6,1,6,2,0,3,7,0,7,4].flatMap(n=>vertices[n]));
  }));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'); let frame=0, disposed=false;
  function draw(time=0) { if(disposed || document.hidden) return; const rect=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio,1.5); const width=Math.max(1,Math.round(rect.width*ratio)),height=Math.max(1,Math.round(rect.height*ratio)); if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;} gl!.viewport(0,0,width,height); gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT); gl!.uniform1f(aspect,width/height); gl!.uniform1f(angle,manipulated?yaw:reduced.matches?.2:Math.sin(time/9000)*.18);gl!.uniform1f(tilt,pitch); const active=selected(); [...rings,...bars].forEach((mesh,i)=>{gl!.uniform1f(forward,active===i?.35:0);gl!.uniform1f(pulse,reduced.matches?100:time/1800-i*1.2);gl!.uniform3f(color,...(i>=4?[.96,.98,1]:active<0||active===i?[.62,.76,.94]:[.2,.32,.47]) as [number,number,number]);gl!.bindBuffer(gl!.ARRAY_BUFFER,mesh.buffer);gl!.vertexAttribPointer(position,3,gl!.FLOAT,false,0,0);gl!.drawArrays(gl!.TRIANGLES,0,mesh.count);}); if(!reduced.matches)frame=requestAnimationFrame(draw); }
  const lost = () => { disposed=true; cancelAnimationFrame(frame); }; canvas.addEventListener('webglcontextlost', lost);
  const restart=()=>{cancelAnimationFrame(frame);draw();};
  const observer=new ResizeObserver(restart);observer.observe(canvas); document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);draw();
  return { rotate: (dx: number, dy: number) => { manipulated=true; yaw+=dx; pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+dy)); restart(); }, reset: () => { yaw=.2;pitch=0;manipulated=true;restart(); }, refresh: restart, dispose:()=>{disposed=true;cancelAnimationFrame(frame);canvas.removeEventListener('webglcontextlost',lost);observer.disconnect();document.removeEventListener('visibilitychange',restart);reduced.removeEventListener('change',restart);buffers.forEach(buffer=>gl.deleteBuffer(buffer));gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);gl.getExtension('WEBGL_lose_context')?.loseContext();} };
}
