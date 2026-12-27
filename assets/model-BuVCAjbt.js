import{U as Nt,c as cr,N as Gt,S as _a,C as qe,R as fr,e as je,w as Ve,V as gt,l as si,M as Jt,F as dr,a as ga,W as li,b as It,d as et,L as dn,H as Ht,D as Ot,B as St,f as un,g as We,p as ur,h as ci,i as pr,j as hr,A as sn,O as mr,k as _r,m as gr,n as vr,o as Sr,q as Er,r as Mr,s as xr,t as Tr,u as Rr,v as Ar,x as br,y as Cr,z as Lr,Z as Pr,E as wr,G as Gn,I as Dr,J as Ur,K as Lt,P as fi,Q as wn,T as Rt,X as Nr,Y as Ir,_ as va,$ as yr,a0 as Sa,a1 as Fr,a2 as Ea,a3 as Or,a4 as Br,a5 as Gr,a6 as Kt,a7 as ht,a8 as qn,a9 as Hr,aa as yt,ab as vn,ac as Vr,ad as Qt,ae as cn,af as jt,ag as pn,ah as Bt,ai as en,aj as Ma,ak as Yt,al as Hn,am as Wr,an as xa,ao as Wt,ap as tn,aq as Xe,ar as kr,as as Dn,at as zr,au as Un,av as kt,aw as Xr,ax as qr,ay as Ta,az as $t,aA as Oe,aB as Kr,aC as Ra,aD as Aa,aE as ba,aF as Tn,aG as Ca,aH as La,aI as Yr,aJ as Zr,aK as $r,aL as Qr,aM as Jr,aN as jr,aO as eo,aP as to,aQ as di,aR as no,aS as Sn,aT as io,aU as ui,aV as pi,aW as hi,aX as ao,aY as mi,aZ as ro,a_ as Kn,a$ as Vn,b0 as Pa,b1 as wa,b2 as Da,b3 as Yn,b4 as Ua,b5 as oo,b6 as so,b7 as lo,b8 as co,b9 as Na,ba as fo,bb as uo,bc as po,bd as Nn,be as In,bf as yn,bg as Fn,bh as _i,bi as gi,bj as vi,bk as Si,bl as Ei,bm as Mi,bn as xi,bo as Ti,bp as Ri,bq as Wn,br as Ai,bs as bi,bt as Ci,bu as Li,bv as Pi,bw as wi,bx as Di,by as Ui,bz as Ni,bA as Ii,bB as yi,bC as Fi,bD as Oi,bE as Bi,bF as Gi,bG as Hi,bH as Vi,bI as Wi,bJ as ki,bK as zi,bL as kn,bM as Xi,bN as Ia,bO as qi,bP as ya,bQ as ho,bR as mo,bS as Ki,bT as _t,bU as _o,bV as Fa,bW as Oa,bX as Ba,bY as Ga,bZ as Ha,b_ as Va,b$ as Wa,c0 as En,c1 as Mn,c2 as ka,c3 as nn,c4 as Zt,c5 as zn,c6 as go,c7 as vo,c8 as So,c9 as Eo,ca as Mo,cb as za,cc as xo,cd as To,ce as Ro,cf as Yi,cg as Ao,ch as bo,ci as Co,cj as Lo}from"./three-core-KT8JBMYh.js";import{m as Ft,g as wt}from"./index-BEaLy_xN.js";import"./images-BEFriMHT.js";function Xa(){let e=null,n=!1,t=null,i=null;function l(s,f){i=e.requestAnimationFrame(l),t(s,f)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Po(e){const n=new WeakMap;function t(x,A){const y=x.array,N=x.usage,_=y.byteLength,T=e.createBuffer();e.bindBuffer(A,T),e.bufferData(A,y,N),x.onUploadCallback();let R;if(y instanceof Float32Array)R=e.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)R=e.HALF_FLOAT;else if(y instanceof Uint16Array)R=e.UNSIGNED_SHORT;else if(y instanceof Int16Array)R=e.SHORT;else if(y instanceof Uint32Array)R=e.UNSIGNED_INT;else if(y instanceof Int32Array)R=e.INT;else if(y instanceof Int8Array)R=e.BYTE;else if(y instanceof Uint8Array)R=e.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)R=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:T,type:R,bytesPerElement:y.BYTES_PER_ELEMENT,version:x.version,size:_}}function i(x,A,y){const N=A.array,_=A.updateRanges;if(e.bindBuffer(y,x),_.length===0)e.bufferSubData(y,0,N);else{_.sort(l);let T=0;for(let R=1;R<_.length;R++){const B=_[T],d=_[R];d.start<=B.start+B.count+1?B.count=Math.max(B.count,d.start+d.count-B.start):(++T,_[T]=d)}_.length=T+1;for(let R=0,B=_.length;R<B;R++){const d=_[R];e.bufferSubData(y,d.start*N.BYTES_PER_ELEMENT,N,d.start,d.count)}A.clearUpdateRanges()}A.onUploadCallback()}function l(x,A){return x.start-A.start}function s(x){return x.isInterleavedBufferAttribute&&(x=x.data),n.get(x)}function f(x){x.isInterleavedBufferAttribute&&(x=x.data);const A=n.get(x);A&&(e.deleteBuffer(A.buffer),n.delete(x))}function v(x,A){if(x.isInterleavedBufferAttribute&&(x=x.data),x.isGLBufferAttribute){const N=n.get(x);(!N||N.version<x.version)&&n.set(x,{buffer:x.buffer,type:x.type,bytesPerElement:x.elementSize,version:x.version});return}const y=n.get(x);if(y===void 0)n.set(x,t(x,A));else if(y.version<x.version){if(y.size!==x.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(y.buffer,x,A),y.version=x.version}}return{get:s,remove:f,update:v}}var wo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Do=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,No=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Io=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fo=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Oo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Go=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ho=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wo=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ko=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$o=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jo=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,es=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ts=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ns=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,is=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,as=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rs="gl_FragColor = linearToOutputTexel( gl_FragColor );",os=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ss=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ls=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cs=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ds=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,us=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ps=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ms=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_s=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ss=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Es=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ms=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ts=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,As=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bs=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cs=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ls=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ps=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ws=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ds=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Us=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ns=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Is=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ys=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Os=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gs=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ws=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ks=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xs=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ks=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ys=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$s=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Js=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,js=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,el=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,al=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ol=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ul=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ml=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_l=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,El=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ml=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rl=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ll=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ul=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Il=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ol=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wl=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ql=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kl=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yl=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zl=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$l=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ql=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jl=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jl=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ec=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ic=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ac=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ue={alphahash_fragment:wo,alphahash_pars_fragment:Do,alphamap_fragment:Uo,alphamap_pars_fragment:No,alphatest_fragment:Io,alphatest_pars_fragment:yo,aomap_fragment:Fo,aomap_pars_fragment:Oo,batching_pars_vertex:Bo,batching_vertex:Go,begin_vertex:Ho,beginnormal_vertex:Vo,bsdfs:Wo,iridescence_fragment:ko,bumpmap_pars_fragment:zo,clipping_planes_fragment:Xo,clipping_planes_pars_fragment:qo,clipping_planes_pars_vertex:Ko,clipping_planes_vertex:Yo,color_fragment:Zo,color_pars_fragment:$o,color_pars_vertex:Qo,color_vertex:Jo,common:jo,defaultnormal_vertex:es,displacementmap_pars_vertex:ts,displacementmap_vertex:ns,emissivemap_fragment:is,emissivemap_pars_fragment:as,colorspace_fragment:rs,colorspace_pars_fragment:os,envmap_fragment:ss,envmap_common_pars_fragment:ls,envmap_pars_fragment:cs,envmap_pars_vertex:fs,envmap_physical_pars_fragment:Ms,envmap_vertex:ds,fog_vertex:us,fog_pars_vertex:ps,fog_fragment:hs,fog_pars_fragment:ms,gradientmap_pars_fragment:_s,lightmap_pars_fragment:gs,lights_lambert_fragment:vs,lights_lambert_pars_fragment:Ss,lights_pars_begin:Es,lights_toon_fragment:xs,lights_toon_pars_fragment:Ts,lights_phong_fragment:Rs,lights_phong_pars_fragment:As,lights_physical_fragment:bs,lights_physical_pars_fragment:Cs,lights_fragment_begin:Ls,lights_fragment_maps:Ps,lights_fragment_end:ws,lightprobes_pars_fragment:Ds,logdepthbuf_fragment:Us,logdepthbuf_pars_fragment:Ns,logdepthbuf_pars_vertex:Is,logdepthbuf_vertex:ys,map_fragment:Fs,map_pars_fragment:Os,map_particle_fragment:Bs,map_particle_pars_fragment:Gs,metalnessmap_fragment:Hs,metalnessmap_pars_fragment:Vs,morphinstance_vertex:Ws,morphcolor_vertex:ks,morphnormal_vertex:zs,morphtarget_pars_vertex:Xs,morphtarget_vertex:qs,normal_fragment_begin:Ks,normal_fragment_maps:Ys,normal_pars_fragment:Zs,normal_pars_vertex:$s,normal_vertex:Qs,normalmap_pars_fragment:Js,clearcoat_normal_fragment_begin:js,clearcoat_normal_fragment_maps:el,clearcoat_pars_fragment:tl,iridescence_pars_fragment:nl,opaque_fragment:il,packing:al,premultiplied_alpha_fragment:rl,project_vertex:ol,dithering_fragment:sl,dithering_pars_fragment:ll,roughnessmap_fragment:cl,roughnessmap_pars_fragment:fl,shadowmap_pars_fragment:dl,shadowmap_pars_vertex:ul,shadowmap_vertex:pl,shadowmask_pars_fragment:hl,skinbase_vertex:ml,skinning_pars_vertex:_l,skinning_vertex:gl,skinnormal_vertex:vl,specularmap_fragment:Sl,specularmap_pars_fragment:El,tonemapping_fragment:Ml,tonemapping_pars_fragment:xl,transmission_fragment:Tl,transmission_pars_fragment:Rl,uv_pars_fragment:Al,uv_pars_vertex:bl,uv_vertex:Cl,worldpos_vertex:Ll,background_vert:Pl,background_frag:wl,backgroundCube_vert:Dl,backgroundCube_frag:Ul,cube_vert:Nl,cube_frag:Il,depth_vert:yl,depth_frag:Fl,distance_vert:Ol,distance_frag:Bl,equirect_vert:Gl,equirect_frag:Hl,linedashed_vert:Vl,linedashed_frag:Wl,meshbasic_vert:kl,meshbasic_frag:zl,meshlambert_vert:Xl,meshlambert_frag:ql,meshmatcap_vert:Kl,meshmatcap_frag:Yl,meshnormal_vert:Zl,meshnormal_frag:$l,meshphong_vert:Ql,meshphong_frag:Jl,meshphysical_vert:jl,meshphysical_frag:ec,meshtoon_vert:tc,meshtoon_frag:nc,points_vert:ic,points_frag:ac,shadow_vert:rc,shadow_frag:oc,sprite_vert:sc,sprite_frag:lc};class Zn extends It{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Da(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Kn(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:Qt});s.uniforms.tEquirect.value=t;const f=new yt(l,s),v=t.minFilter;return t.minFilter===dn&&(t.minFilter=Lt),new Yn(1,10,this).update(n,f),t.minFilter=v,f.geometry.dispose(),f.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let f=0;f<6;f++)n.setRenderTarget(this,f),n.clear(t,i,l);n.setRenderTarget(s)}}class qa{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new yt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===nn||n.mapping===Zt?(this._cubemapMaterial===null&&(this._cubemapMaterial=$i(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zi(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const f=n.width>>t;n.viewport.set(0,0,f,f),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$i(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zi(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Rn(e,n,t){return new Zn(e,{minFilter:dn,generateMipmaps:n,type:Ht,colorSpace:ka,depthBuffer:t})}function an(e,n,t){return new Kt({name:e,uniforms:n,vertexShader:Ue.cube_vert,fragmentShader:t,side:St,blending:Qt,depthTest:!1,depthWrite:!1})}function Zi(e){return an(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $i(e){return an(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const cc=256,Qi=256,fc=512;class dc{constructor(n){this._cubeMapGenerator=new qa(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const l=t*9-1,s=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,f=Math.min(Math.max(zn(6/s),16),cc),v=Math.min(2*f,Qi),x=2/v,A=2/f,y=Math.max(Math.sqrt(Math.max(s*s-A*A/3-x*x/6,0)),.25*A);i!==null&&i.width!==f&&(i.dispose(),i=null),i===null&&(i=Rn(f,!1,!1),i.texture.minFilter=Lt);const N=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=uc());const _=this._blurMaterial.uniforms;return _.envMap.value=N.texture,_.falloff.value=-.5/(y*y),_.level.value=Math.log2(N.width/v),_.sourceSize.value=v,_.radius.value=f>16?Math.ceil(4*y/x):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,l=n.mapping===nn||n.mapping===Zt?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(zn(l),Qi),fc);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rn(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function uc(){return an("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const de={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Ut={basic:{uniforms:_t([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:_t([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:_t([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:_t([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:_t([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:_t([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:_t([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:_t([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:_t([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:_t([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:_t([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:_t([de.common,de.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:_t([de.lights,de.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Ut.physical={uniforms:_t([Ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const _n={r:0,b:0,g:0},pc=new Jt,Ka=new Oe;Ka.set(-1,0,0,0,1,0,0,0,1);function hc(e,n,t,i,l,s){const f=new qe(0);let v=l===!0?0:1,x,A,y=null,N=0,_=null,T=new WeakMap,R=null;function B(L){let m=L.isScene===!0?L.background:null;if(m&&m.isTexture){const a=m.mapping;(a===nn||a===Zt||a===En||a===Mn)&&L.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=d(L):m=n.get(m)}return m}function d(L){const m=L.background;let a=T.get(L);a===void 0&&(a={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){a.texture.removeEventListener("dispose",a.onTextureDispose),a.texture=null,a.renderTarget.dispose(),a.renderTarget=null}},T.set(L,a));const p=L.backgroundBlurriness;if(a.texture!==m||a.version!==m.pmremVersion||a.blurriness!==p){const b=m.image;if(!(b&&(m.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;R===null&&(R=new dc(e)),a.renderTarget=R.fromTexture(m,p,a.renderTarget),a.texture!==m&&(a.texture!==null&&a.texture.removeEventListener("dispose",a.onTextureDispose),m.addEventListener("dispose",a.onTextureDispose),a.texture=m),a.version=m.pmremVersion,a.blurriness=p}return a.renderTarget.texture}function c(L){let m=!1;const a=B(L);a===null?F(f,v):a&&a.isColor&&(F(a,1),m=!0);const p=e.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(L,m){const a=B(m);a&&a.isCubeTexture?(A===void 0&&(A=new yt(new Kn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Vn(Ut.backgroundCube.uniforms),vertexShader:Ut.backgroundCube.vertexShader,fragmentShader:Ut.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(p,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(A)),A.material.uniforms.envMap.value=a,A.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(pc.makeRotationFromEuler(m.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Ka),A.material.toneMapped=et.getTransfer(a.colorSpace)!==Xe,(y!==a||N!==a.version||_!==e.toneMapping)&&(A.material.needsUpdate=!0,y=a,N=a.version,_=e.toneMapping),A.layers.enableAll(),L.unshift(A,A.geometry,A.material,0,0,null)):a&&a.isTexture&&(x===void 0&&(x=new yt(new Pa(2,2),new Kt({name:"BackgroundMaterial",uniforms:Vn(Ut.background.uniforms),vertexShader:Ut.background.vertexShader,fragmentShader:Ut.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(x)),x.material.uniforms.t2D.value=a,x.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,x.material.toneMapped=et.getTransfer(a.colorSpace)!==Xe,a.matrixAutoUpdate===!0&&a.updateMatrix(),x.material.uniforms.uvTransform.value.copy(a.matrix),(y!==a||N!==a.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,y=a,N=a.version,_=e.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null))}function F(L,m){L.getRGB(_n,wa(e)),t.buffers.color.setClear(_n.r,_n.g,_n.b,m,s)}function C(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),T=new WeakMap,R!==null&&(R.dispose(),R=null)}return{getClearColor:function(){return f},setClearColor:function(L,m=1){f.set(L),v=m,F(f,v)},getClearAlpha:function(){return v},setClearAlpha:function(L){v=L,F(f,v)},render:c,addToRenderList:E,dispose:C}}function mc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=_(null);let s=l,f=!1;function v(O,z,D,W,J){let Y=!1;const H=N(O,W,D,z);s!==H&&(s=H,A(s.object)),Y=T(O,W,D,J),Y&&R(O,W,D,J),J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(Y||f)&&(f=!1,C(O,z,D,W),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function x(){return e.createVertexArray()}function A(O){return e.bindVertexArray(O)}function y(O){return e.deleteVertexArray(O)}function N(O,z,D,W){const J=W.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const H=O.isInstancedMesh===!0?O.id:0;let j=Y[H];j===void 0&&(j={},Y[H]=j);let K=j[D.id];K===void 0&&(K={},j[D.id]=K);let te=K[J];return te===void 0&&(te=_(x()),K[J]=te),te}function _(O){const z=[],D=[],W=[];for(let J=0;J<t;J++)z[J]=0,D[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:W,object:O,attributes:{},index:null}}function T(O,z,D,W){const J=s.attributes,Y=z.attributes;let H=0;const j=D.getAttributes();for(const K in j)if(j[K].location>=0){const Me=J[K];let xe=Y[K];if(xe===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;H++}return s.attributesNum!==H||s.index!==W}function R(O,z,D,W){const J={},Y=z.attributes;let H=0;const j=D.getAttributes();for(const K in j)if(j[K].location>=0){let Me=Y[K];Me===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(Me=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(Me=O.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),J[K]=xe,H++}s.attributes=J,s.attributesNum=H,s.index=W}function B(){const O=s.newAttributes;for(let z=0,D=O.length;z<D;z++)O[z]=0}function d(O){c(O,0)}function c(O,z){const D=s.newAttributes,W=s.enabledAttributes,J=s.attributeDivisors;D[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),J[O]!==z&&(e.vertexAttribDivisor(O,z),J[O]=z)}function E(){const O=s.newAttributes,z=s.enabledAttributes;for(let D=0,W=z.length;D<W;D++)z[D]!==O[D]&&(e.disableVertexAttribArray(D),z[D]=0)}function F(O,z,D,W,J,Y,H){H===!0?e.vertexAttribIPointer(O,z,D,J,Y):e.vertexAttribPointer(O,z,D,W,J,Y)}function C(O,z,D,W){B();const J=W.attributes,Y=D.getAttributes(),H=z.defaultAttributeValues;for(const j in Y){const K=Y[j];if(K.location>=0){let te=J[j];if(te===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,He=n.get(te);if(He===void 0)continue;const q=He.buffer,pe=He.type,ve=He.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===Na;if(te.isInterleavedBufferAttribute){const he=te.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,mt=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<K.locationSize;Le++)c(K.location+Le,he.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<K.locationSize;Le++)d(K.location+Le);e.bindBuffer(e.ARRAY_BUFFER,q);for(let Le=0;Le<K.locationSize;Le++)F(K.location+Le,xe/K.locationSize,pe,Me,Ie*ve,(mt+xe/K.locationSize*Le)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)c(K.location+he,te.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<K.locationSize;he++)d(K.location+he);e.bindBuffer(e.ARRAY_BUFFER,q);for(let he=0;he<K.locationSize;he++)F(K.location+he,xe/K.locationSize,pe,Me,xe*ve,xe/K.locationSize*he*ve,be)}}else if(H!==void 0){const Me=H[j];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(K.location,Me);break;case 3:e.vertexAttrib3fv(K.location,Me);break;case 4:e.vertexAttrib4fv(K.location,Me);break;default:e.vertexAttrib1fv(K.location,Me)}}}}E()}function L(){b();for(const O in i){const z=i[O];for(const D in z){const W=z[D];for(const J in W){const Y=W[J];for(const H in Y)y(Y[H].object),delete Y[H];delete W[J]}}delete i[O]}}function m(O){if(i[O.id]===void 0)return;const z=i[O.id];for(const D in z){const W=z[D];for(const J in W){const Y=W[J];for(const H in Y)y(Y[H].object),delete Y[H];delete W[J]}}delete i[O.id]}function a(O){for(const z in i){const D=i[z];for(const W in D){const J=D[W];if(J[O.id]===void 0)continue;const Y=J[O.id];for(const H in Y)y(Y[H].object),delete Y[H];delete J[O.id]}}}function p(O){for(const z in i){const D=i[z],W=O.isInstancedMesh===!0?O.id:0,J=D[W];if(J!==void 0){for(const Y in J){const H=J[Y];for(const j in H)y(H[j].object),delete H[j];delete J[Y]}delete D[W],Object.keys(D).length===0&&delete i[z]}}}function b(){S(),f=!0,s!==l&&(s=l,A(s.object))}function S(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:v,reset:b,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:m,releaseStatesOfObject:p,releaseStatesOfProgram:a,initAttributes:B,enableAttribute:d,disableUnusedAttributes:E}}function _c(e,n,t){let i;function l(x){i=x}function s(x,A){e.drawArrays(i,x,A),t.update(A,i,1)}function f(x,A,y){y!==0&&(e.drawArraysInstanced(i,x,A,y),t.update(A,i,y))}function v(x,A,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,x,0,A,0,y);let _=0;for(let T=0;T<y;T++)_+=A[T];t.update(_,i,1)}this.setMode=l,this.render=s,this.renderInstances=f,this.renderMultiDraw=v}function gc(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(a){return!(a!==kt&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function v(a){const p=a===Ht&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==Nt&&a!==Bt&&!p&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function x(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=t.precision!==void 0?t.precision:"highp";const y=x(A);y!==A&&(Ve("WebGLRenderer:",A,"not supported, using",y,"instead."),A=y);const N=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&N===!1;t.reversedDepthBuffer===!0&&N===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&N===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),m=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:f,textureTypeReadable:v,precision:A,logarithmicDepthBuffer:_,reversedDepthBuffer:N,maxTextures:T,maxVertexTextures:R,maxTextureSize:B,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:E,maxVaryings:F,maxFragmentUniforms:C,maxSamples:L,samples:m}}function vc(e){const n=this;let t=null,i=0,l=!1,s=!1;const f=new Kr,v=new Oe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(N,_){const T=N.length!==0||_||i!==0||l;return l=_,i=N.length,T},this.beginShadows=function(){s=!0,y(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(N,_){t=y(N,_,0)},this.setState=function(N,_,T){const R=N.clippingPlanes,B=N.clipIntersection,d=N.clipShadows,c=e.get(N);if(!l||R===null||R.length===0||s&&!d)s?y(null):A();else{const E=s?0:i,F=E*4;let C=c.clippingState||null;x.value=C,C=y(R,_,F,T);for(let L=0;L!==F;++L)C[L]=t[L];c.clippingState=C,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=E}};function A(){x.value!==t&&(x.value=t,x.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function y(N,_,T,R){const B=N!==null?N.length:0;let d=null;if(B!==0){if(d=x.value,R!==!0||d===null){const c=T+B*4,E=_.matrixWorldInverse;v.getNormalMatrix(E),(d===null||d.length<c)&&(d=new Float32Array(c));for(let F=0,C=T;F!==B;++F,C+=4)f.copy(N[F]).applyMatrix4(E,v),f.normal.toArray(d,C),d[C+3]=f.constant}x.value=d,x.needsUpdate=!0}return n.numPlanes=B,n.numIntersection=0,d}}const Ji=256,Sc=3,Ec=20,Ya=256,Za=16,Mc=3,xc=new We,Tc=new qe;class An{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qa(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:f=256,position:v=xc}=s,x=this._renderer;this._setSize(f);const A=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);const N=x.autoClear,_=x.autoClearColor,T=x.autoClearDepth,R=x.autoClearStencil,B=n.background;x.autoClear=!0,x.autoClearColor=!0,x.autoClearDepth=!0,x.autoClearStencil=!0,B===null&&(n.background=x.getClearColor(Tc));const d=new Yn(i,l,y);return d.position.copy(v),d.update(x,n),x.autoClear=N,x.autoClearColor=_,x.autoClearDepth=T,x.autoClearStencil=R,n.background=B,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(A,t)),this._applyPMREM(A),A}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ji,zn(n))}_fromTexture(n,t){n.mapping===nn||n.mapping===Zt?this._setSize(n.image.length===0?Ji:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Rn(n,!1,!1),i=Math.log2(n)-Sc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Rc(),this._integrationMaterial=Ac());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Za);for(let f=0;f<=i;f++){const v=An.lodToRoughness(f,i);if(f>i-Mc)s.roughness.value=v,this._cubeMapGenerator.render(n,f,this._integrationMaterial);else{const x=v>0?Math.log2(t)+.5*Math.log2(6/(Ya*Math.pow(v,4)))+.5:0;l.roughness.value=v,l.lodBias.value=x,this._cubeMapGenerator.render(n,f,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=bc());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),l.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}}function Rc(){return an("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ya}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ac(){return an("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Za}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bc(){return an("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ec}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cc(e){let n=new WeakMap,t=new WeakMap,i=null;function l(_,T=!1){return _==null?null:T?f(_):s(_)}function s(_){if(_&&_.isTexture){const T=_.mapping;if(T===En||T===Mn)if(n.has(_)){const R=n.get(_).texture;return v(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const B=new Zn(R.height);return B.fromEquirectangularTexture(e,_),n.set(_,B),_.addEventListener("dispose",A),v(B.texture,_.mapping)}else return null}}return _}function f(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const T=_.mapping,R=T===En||T===Mn,B=T===nn||T===Zt;if(R||B){let d=t.get(_);const c=d!==void 0?d.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==c)return i===null&&(i=new An(e)),d=R?i.fromEquirectangular(_,d):i.fromCubemap(_,d),d.texture.pmremVersion=_.pmremVersion,t.set(_,d),d.texture;if(d!==void 0)return d.texture;{const E=_.image;return R&&E&&E.height>0||B&&E&&x(E)?(i===null&&(i=new An(e)),d=R?i.fromEquirectangular(_):i.fromCubemap(_),d.texture.pmremVersion=_.pmremVersion,t.set(_,d),_.addEventListener("dispose",y),d.texture):null}}}return _}function v(_,T){return T===En?_.mapping=nn:T===Mn&&(_.mapping=Zt),_}function x(_){let T=0;const R=6;for(let B=0;B<R;B++)_[B]!==void 0&&T++;return T===R}function A(_){const T=_.target;T.removeEventListener("dispose",A);const R=n.get(T);R!==void 0&&(n.delete(T),R.dispose())}function y(_){const T=_.target;T.removeEventListener("dispose",y);const R=t.get(T);R!==void 0&&(t.delete(T),R.dispose())}function N(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:N}}function Lc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Ta("WebGLRenderer: "+i+" extension not supported."),l}}}function Pc(e,n,t,i){const l={},s=new WeakMap,f=new FinalizationRegistry(R=>delete l[R]);function v(R){x(R.target)}function x(R){R.index!==null&&n.remove(R.index);for(const d in R.attributes)n.remove(R.attributes[d]);R.removeEventListener("dispose",v),delete l[R.id],f.unregister(R);const B=s.get(R);B&&(n.remove(B),s.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function A(R,B){return l[B.id]!==void 0||(B.addEventListener("dispose",v),l[B.id]=new WeakRef(B),f.register(B,B.id,B),t.memory.geometries++),B}function y(R){const B=R.attributes;for(const d in B)n.update(B[d],e.ARRAY_BUFFER)}function N(R){const B=R.index,d=R.attributes.position;let c=0;if(d===void 0)return;const E=B!==null?B.count:d.count-1,F=d.count>=65535?ho:mo,C=new F(Math.ceil(E/3)*6,1),L=C.array;if(B!==null){const a=B.array;c=B.version;for(let p=0,b=0;p<E;p+=3){const S=a[p+0],O=a[p+1],z=a[p+2];L[b++]=S,L[b++]=O,L[b++]=O,L[b++]=z,L[b++]=z,L[b++]=S}}else{c=d.version;for(let a=0,p=0;a<E;a+=3){const b=a+0,S=a+1,O=a+2;L[p++]=b,L[p++]=S,L[p++]=S,L[p++]=O,L[p++]=O,L[p++]=b}}C.version=c;const m=s.get(R);m&&n.remove(m),s.set(R,C)}function _(R){const B=s.get(R);if(B){const d=R.index;d!==null&&B.version<d.version&&N(R)}else N(R);return s.get(R)}function T(){for(const R in l){const B=l[R].deref();B!==void 0&&x(B)}}return{get:A,update:y,getWireframeAttribute:_,dispose:T}}function wc(e,n,t){let i;function l(N){i=N}let s,f;function v(N){s=N.type,f=N.bytesPerElement}function x(N,_){e.drawElements(i,_,s,N*f),t.update(_,i,1)}function A(N,_,T){T!==0&&(e.drawElementsInstanced(i,_,s,N*f,T),t.update(_,i,T))}function y(N,_,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,s,N,0,T);let B=0;for(let d=0;d<T;d++)B+=_[d];t.update(B,i,1)}this.setMode=l,this.setIndex=v,this.render=x,this.renderInstances=A,this.renderMultiDraw=y}function Dc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,f,v){switch(t.calls++,f){case e.TRIANGLES:t.triangles+=v*(s/3);break;case e.LINES:t.lines+=v*(s/2);break;case e.LINE_STRIP:t.lines+=v*(s-1);break;case e.LINE_LOOP:t.lines+=v*s;break;case e.POINTS:t.points+=v*s;break;default:je("WebGLInfo: Unknown draw mode:",f);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Uc(e,n,t){const i=new WeakMap,l=new gt;function s(f,v,x){const A=f.morphTargetInfluences,y=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,N=y!==void 0?y.length:0;let _=i.get(v);if(_===void 0||_.count!==N){let b=function(){a.dispose(),i.delete(v),v.removeEventListener("dispose",b)};_!==void 0&&_.texture.dispose();const T=v.morphAttributes.position!==void 0,R=v.morphAttributes.normal!==void 0,B=v.morphAttributes.color!==void 0,d=v.morphAttributes.position||[],c=v.morphAttributes.normal||[],E=v.morphAttributes.color||[];let F=0;T===!0&&(F=1),R===!0&&(F=2),B===!0&&(F=3);let C=v.attributes.position.count*F,L=1;C>n.maxTextureSize&&(L=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize);const m=new Float32Array(C*L*4*N),a=new Ia(m,C,L,N);a.type=Bt,a.needsUpdate=!0;const p=F*4;for(let S=0;S<N;S++){const O=d[S],z=c[S],D=E[S],W=C*L*4*S;for(let J=0;J<O.count;J++){const Y=J*p;T===!0&&(l.fromBufferAttribute(O,J),m[W+Y+0]=l.x,m[W+Y+1]=l.y,m[W+Y+2]=l.z,m[W+Y+3]=0),R===!0&&(l.fromBufferAttribute(z,J),m[W+Y+4]=l.x,m[W+Y+5]=l.y,m[W+Y+6]=l.z,m[W+Y+7]=0),B===!0&&(l.fromBufferAttribute(D,J),m[W+Y+8]=l.x,m[W+Y+9]=l.y,m[W+Y+10]=l.z,m[W+Y+11]=D.itemSize===4?l.w:1)}}_={count:N,texture:a,size:new ht(C,L)},i.set(v,_),v.addEventListener("dispose",b)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)x.getUniforms().setValue(e,"morphTexture",f.morphTexture,t);else{let T=0;for(let B=0;B<A.length;B++)T+=A[B];const R=v.morphTargetsRelative?1:1-T;x.getUniforms().setValue(e,"morphTargetBaseInfluence",R),x.getUniforms().setValue(e,"morphTargetInfluences",A)}x.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),x.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:s}}function Nc(e,n,t,i,l){let s=new WeakMap;function f(A){const y=l.render.frame,N=A.geometry,_=n.get(A,N);if(s.get(_)!==y&&(n.update(_),s.set(_,y)),A.isInstancedMesh&&(A.hasEventListener("dispose",x)===!1&&A.addEventListener("dispose",x),s.get(A)!==y&&(t.update(A.instanceMatrix,e.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,e.ARRAY_BUFFER),s.set(A,y))),A.isSkinnedMesh){const T=A.skeleton;s.get(T)!==y&&(T.update(),s.set(T,y))}return _}function v(){s=new WeakMap}function x(A){const y=A.target;y.removeEventListener("dispose",x),i.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:f,dispose:v}}const Ic={[Wa]:"LINEAR_TONE_MAPPING",[Va]:"REINHARD_TONE_MAPPING",[Ha]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Fa]:"CUSTOM_TONE_MAPPING"};function yc(e,n,t,i,l,s){const f=new It(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let v=null,x=null,A=null;const y=new qn;y.setAttribute("position",new Hn([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new Hn([0,2,0,0,2,0],2));const N=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new yt(y,N),T=new xa(-1,1,1,-1,0,1);let R=null,B=null,d=!1,c,E=null,F=[],C=!1,L=performance.now();this.setSize=function(m,a){f.setSize(m,a),v!==null&&v.setSize(m,a),x!==null&&x.setSize(m,a);for(let p=0;p<F.length;p++){const b=F[p];b.setSize&&b.setSize(m,a)}},this.setEffects=function(m){F=m,C=F.length>0&&F[0].isRenderPass===!0;const a=f.width,p=f.height;F.length>0&&v===null&&(v=new It(a,p,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),x=new It(a,p,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));const b=l===!0&&F.some(S=>S.needsDepthTexture===!0);b!==(f.depthTexture!==null)&&(b===!0&&A===null&&(A=new pn(a,p),s===!0&&(A.format=Wt,A.type=tn)),f.dispose(),f.depthTexture=b?A:null,f.resolveDepthBuffer=b,f.storeMultisampledDepthBuffer=b);for(let S=0;S<F.length;S++){const O=F[S];O.setSize&&O.setSize(a,p),b&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(A)}},this.begin=function(m,a){if(d||m.toneMapping===Gt&&F.length===0)return!1;if(E=a,a!==null){const p=a.width,b=a.height;(f.width!==p||f.height!==b)&&this.setSize(p,b)}return C===!1&&m.setRenderTarget(f),c=m.toneMapping,m.toneMapping=Gt,!0},this.hasRenderPass=function(){return C},this.end=function(m){m.toneMapping=c,d=!0;const a=performance.now(),p=(a-L)/1e3;L=a;let b=f,S=v;for(let O=0;O<F.length;O++){const z=F[O];z.enabled!==!1&&(z.render(m,S,b,p),z.needsSwap!==!1&&(b=S,S=S===v?x:v))}if(R!==m.outputColorSpace||B!==m.toneMapping){R=m.outputColorSpace,B=m.toneMapping,N.defines={},et.getTransfer(R)===Xe&&(N.defines.SRGB_TRANSFER="");const O=Ic[B];O&&(N.defines[O]=""),N.needsUpdate=!0}N.uniforms.tDiffuse.value=b.texture,m.setRenderTarget(E),m.render(_,T),E=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){f.dispose(),v!==null&&v.dispose(),x!==null&&x.dispose(),A!==null&&A.dispose(),y.dispose(),N.dispose()}}const $a=new za,Qa=new pn(1,1),Ja=new Ma(1),ja=new Ia,er=new Mo,tr=new Da,ji=[],ea=[],ta=new Float32Array(16),na=new Float32Array(9),ia=new Float32Array(4);function rn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=ji[l];if(s===void 0&&(s=new Float32Array(l),ji[l]=s),n!==0){i.toArray(s,0);for(let f=1,v=0;f!==n;++f)v+=t,e[f].toArray(s,v)}return s}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function bn(e,n){let t=ea[n];t===void 0&&(t=new Int32Array(n),ea[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Fc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Oc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Bc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Gc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function Hc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;ia.set(i),e.uniformMatrix2fv(this.addr,!1,ia),st(t,i)}}function Vc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;na.set(i),e.uniformMatrix3fv(this.addr,!1,na),st(t,i)}}function Wc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;ta.set(i),e.uniformMatrix4fv(this.addr,!1,ta),st(t,i)}}function kc(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Kc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function $c(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Cn(e){return e.version===0&&(e.compareFunction=Ea,e.needsUpdate=!0),e}function Qc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=Cn(Qa):s=$a,t.setTexture2D(n||s,l)}function Jc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||er,l)}function jc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Cn(Ja):s=tr,t.setTextureCube(n||s,l)}function ef(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||ja,l)}function tf(e){switch(e){case 5126:return Fc;case 35664:return Oc;case 35665:return Bc;case 35666:return Gc;case 35674:return Hc;case 35675:return Vc;case 35676:return Wc;case 5124:case 35670:return kc;case 35667:case 35671:return zc;case 35668:case 35672:return Xc;case 35669:case 35673:return qc;case 5125:return Kc;case 36294:return Yc;case 36295:return Zc;case 36296:return $c;case 35678:case 36198:case 36298:case 36306:case 35682:return Qc;case 35679:case 36299:case 36307:return Jc;case 35680:case 36300:case 36308:case 36293:return jc;case 36289:case 36303:case 36311:case 36292:return ef}}function nf(e,n){e.uniform1fv(this.addr,n)}function af(e,n){const t=rn(n,this.size,2);e.uniform2fv(this.addr,t)}function rf(e,n){const t=rn(n,this.size,3);e.uniform3fv(this.addr,t)}function of(e,n){const t=rn(n,this.size,4);e.uniform4fv(this.addr,t)}function sf(e,n){const t=rn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function lf(e,n){const t=rn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function cf(e,n){const t=rn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function ff(e,n){e.uniform1iv(this.addr,n)}function df(e,n){e.uniform2iv(this.addr,n)}function uf(e,n){e.uniform3iv(this.addr,n)}function pf(e,n){e.uniform4iv(this.addr,n)}function hf(e,n){e.uniform1uiv(this.addr,n)}function mf(e,n){e.uniform2uiv(this.addr,n)}function _f(e,n){e.uniform3uiv(this.addr,n)}function gf(e,n){e.uniform4uiv(this.addr,n)}function vf(e,n,t){const i=this.cache,l=n.length,s=bn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let f;this.type===e.SAMPLER_2D_SHADOW?f=Cn(Qa):f=$a;for(let v=0;v!==l;++v)t.setTexture2D(n[v]||f,s[v])}function Sf(e,n,t){const i=this.cache,l=n.length,s=bn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let f=0;f!==l;++f)t.setTexture3D(n[f]||er,s[f])}function Ef(e,n,t){const i=this.cache,l=n.length,s=bn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let f;this.type===e.SAMPLER_CUBE_SHADOW?f=Cn(Ja):f=tr;for(let v=0;v!==l;++v)t.setTextureCube(n[v]||f,s[v])}function Mf(e,n,t){const i=this.cache,l=n.length,s=bn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let f=0;f!==l;++f)t.setTexture2DArray(n[f]||ja,s[f])}function xf(e){switch(e){case 5126:return nf;case 35664:return af;case 35665:return rf;case 35666:return of;case 35674:return sf;case 35675:return lf;case 35676:return cf;case 5124:case 35670:return ff;case 35667:case 35671:return df;case 35668:case 35672:return uf;case 35669:case 35673:return pf;case 5125:return hf;case 36294:return mf;case 36295:return _f;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Mf}}class Tf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tf(t.type)}}class Rf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xf(t.type)}}class Af{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,f=l.length;s!==f;++s){const v=l[s];v.setValue(n,t[v.id],i)}}}const On=/(\w+)(\])?(\[|\.)?/g;function aa(e,n){e.seq.push(n),e.map[n.id]=n}function bf(e,n,t){const i=e.name,l=i.length;for(On.lastIndex=0;;){const s=On.exec(i),f=On.lastIndex;let v=s[1];const x=s[2]==="]",A=s[3];if(x&&(v=v|0),A===void 0||A==="["&&f+2===l){aa(t,A===void 0?new Tf(v,e,n):new Rf(v,e,n));break}else{let N=t.map[v];N===void 0&&(N=new Af(v),aa(t,N)),t=N}}}class xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let f=0;f<i;++f){const v=n.getActiveUniform(t,f),x=n.getUniformLocation(t,v.name);bf(v,x,this)}const l=[],s=[];for(const f of this.seq)f.type===n.SAMPLER_2D_SHADOW||f.type===n.SAMPLER_CUBE_SHADOW||f.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(f):s.push(f);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,f=t.length;s!==f;++s){const v=t[s],x=i[v.id];x.needsUpdate!==!1&&v.setValue(n,x.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const f=n[l];f.id in t&&i.push(f)}return i}}function ra(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Cf=37297;let Lf=0;function Pf(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let f=l;f<s;f++){const v=f+1;i.push(`${v===n?">":" "} ${v}: ${t[f]}`)}return i.join(`
`)}const oa=new Oe;function wf(e){et._getMatrix(oa,et.workingColorSpace,e);const n=`mat3( ${oa.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case ya:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function sa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const f=/ERROR: 0:(\d+)/.exec(s);if(f){const v=parseInt(f[1]);return t.toUpperCase()+`

`+s+`

`+Pf(e.getShaderSource(n),v)}else return s}function Df(e,n){const t=wf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Uf={[Wa]:"Linear",[Va]:"Reinhard",[Ha]:"Cineon",[Ga]:"ACESFilmic",[Ba]:"AgX",[Oa]:"Neutral",[Fa]:"Custom"};function Nf(e,n){const t=Uf[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gn=new We;function If(){et.getLuminanceCoefficients(gn);const e=gn.x.toFixed(4),n=gn.y.toFixed(4),t=gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Ff(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Of(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),f=s.name;let v=1;s.type===e.FLOAT_MAT2&&(v=2),s.type===e.FLOAT_MAT3&&(v=3),s.type===e.FLOAT_MAT4&&(v=4),t[f]={type:s.type,location:e.getAttribLocation(n,f),locationSize:v}}return t}function fn(e){return e!==""}function la(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ca(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xn(e){return e.replace(Bf,Gf)}function Gf(e,n){const t=Ue[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Xn(t)}const Hf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fa(e){return e.replace(Hf,Vf)}function Vf(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function da(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Wf={[vn]:"SHADOWMAP_TYPE_PCF",[cn]:"SHADOWMAP_TYPE_VSM"};function kf(e){return Wf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zf={[Zt]:"ENVMAP_MODE_REFRACTION"};function Xf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":zf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qf={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[So]:"ENVMAP_BLENDING_MIX",[vo]:"ENVMAP_BLENDING_ADD"};function Kf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":qf[e.combine]||"ENVMAP_BLENDING_NONE"}function Yf(e,n,t,i){const l=e.getContext(),s=t.defines;let f=t.vertexShader,v=t.fragmentShader;const x=kf(t),A=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=Xf(t),N=Kf(t),_=yf(t),T=Ff(s),R=l.createProgram();let B,d,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(B=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(fn).join(`
`),B.length>0&&(B+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(fn).join(`
`),d.length>0&&(d+=`
`)):(B=[da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),d=[da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.envMap?"#define "+y:"",t.envMap?"#define "+N:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gt?"#define TONE_MAPPING":"",t.toneMapping!==Gt?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Gt?Nf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Df("linearToOutputTexel",t.outputColorSpace),If(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),f=Xn(f),f=la(f,t),f=ca(f,t),v=Xn(v),v=la(v,t),v=ca(v,t),f=fa(f),v=fa(v),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,B=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,d=["#define varying in",t.glslVersion===Ki?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ki?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=c+B+f,F=c+d+v,C=ra(l,l.VERTEX_SHADER,E),L=ra(l,l.FRAGMENT_SHADER,F);l.attachShader(R,C),l.attachShader(R,L),t.index0AttributeName!==void 0?l.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function m(S){if(e.debug.checkShaderErrors){const O=l.getProgramInfoLog(R)||"",z=l.getShaderInfoLog(C)||"",D=l.getShaderInfoLog(L)||"",W=O.trim(),J=z.trim(),Y=D.trim();let H=!0,j=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,R,C,L);else{const K=sa(l,C,"vertex"),te=sa(l,L,"fragment");je("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+W+`
`+K+`
`+te)}else W!==""?Ve("WebGLProgram: Program Info Log:",W):(J===""||Y==="")&&(j=!1);j&&(S.diagnostics={runnable:H,programLog:W,vertexShader:{log:J,prefix:B},fragmentShader:{log:Y,prefix:d}})}l.deleteShader(C),l.deleteShader(L),a=new xn(l,R),p=Of(l,R)}let a;this.getUniforms=function(){return a===void 0&&m(this),a};let p;this.getAttributes=function(){return p===void 0&&m(this),p};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=l.getProgramParameter(R,Cf)),b},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lf++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=C,this.fragmentShader=L,this}let Zf=0;class $f{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Qf(n),t.set(n,i)),i}}class Qf{constructor(n){this.id=Zf++,this.code=n,this.usedTimes=0}}function Jf(e){return e===jt||e===Wn||e===kn}function jf(e,n,t,i,l,s){const f=new _o,v=new $f,x=new Set,A=[],y=new Map,N=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(a){return x.add(a),a===0?"uv":`uv${a}`}function R(a,p,b,S,O,z){const D=S.fog,W=O.geometry,J=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?S.environment:null,Y=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,H=n.get(a.envMap||J,Y),j=_[a.type];let K=i.precision;a.precision!==null&&(K=i.getMaxPrecision(a.precision),K!==a.precision&&Ve("WebGLProgram.getParameters:",a.precision,"not supported, using",K,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let He,q,pe,ve;if(j){const fe=Ut[j];He=fe.vertexShader,q=fe.fragmentShader}else{He=a.vertexShader,q=a.fragmentShader;const fe=v.getVertexShaderStage(a),De=v.getFragmentShaderStage(a);v.update(a,fe,De),pe=fe.id,ve=De.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,mt=O.isBatchedMesh===!0,Le=!!a.map,Ke=!!a.matcap,Ze=!!H,ye=Ze&&H.isPMREMTexture===!0,ct=!!a.aoMap,tt=!!a.lightMap,Et=!!a.bumpMap&&a.wireframe===!1,$e=!!a.normalMap,At=!!a.displacementMap,ft=!!a.emissiveMap,vt=!!a.metalnessMap,Mt=!!a.roughnessMap,xt=a.anisotropy>0,M=a.clearcoat>0,Tt=a.diffuseRoughness>0,Qe=a.dispersion>0,Je=a.retroreflectivity>0,ae=a.iridescence>0,at=a.sheen>0,Re=a.transmission>0,Pe=xt&&!!a.anisotropyMap,u=M&&!!a.clearcoatMap,r=M&&!!a.clearcoatNormalMap,P=M&&!!a.clearcoatRoughnessMap,Z=Tt&&!!a.diffuseRoughnessMap,X=ae&&!!a.iridescenceMap,ne=ae&&!!a.iridescenceThicknessMap,re=at&&!!a.sheenColorMap,V=at&&!!a.sheenRoughnessMap,k=!!a.specularMap,ie=!!a.specularColorMap,me=!!a.specularIntensityMap,h=Re&&!!a.transmissionMap,G=Re&&!!a.thicknessMap,$=!!a.gradientMap,ee=!!a.alphaMap,le=a.alphaTest>0,ce=!!a.alphaHash,Ae=!!a.extensions;let Q=Gt;a.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Q=e.toneMapping);const we=ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ee={shaderID:j,shaderType:a.type,shaderName:a.name,vertexShader:He,fragmentShader:q,defines:a.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:K,batching:mt,batchingColor:mt&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:Le,matcap:Ke,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:ye,envMapMaxLod:ye?we.length-1:null,envMapSize:ye?we[0].width:null,aoMap:ct,lightMap:tt,bumpMap:Et,normalMap:$e,displacementMap:At,emissiveMap:ft,normalMapObjectSpace:$e&&a.normalMapType===ro,normalMapTangentSpace:$e&&a.normalMapType===mi,packedNormalMap:$e&&a.normalMapType===mi&&Jf(a.normalMap.format),metalnessMap:vt,roughnessMap:Mt,anisotropy:xt,anisotropyMap:Pe,clearcoat:M,clearcoatMap:u,clearcoatNormalMap:r,clearcoatRoughnessMap:P,diffuseRoughness:Tt,diffuseRoughnessMap:Z,dispersion:Qe,retroreflection:Je,iridescence:ae,iridescenceMap:X,iridescenceThicknessMap:ne,sheen:at,sheenColorMap:re,sheenRoughnessMap:V,specularMap:k,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:h,thicknessMap:G,gradientMap:$,opaque:a.transparent===!1&&a.blending===Sn&&a.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:a.combine,mapUv:Le&&T(a.map.channel),aoMapUv:ct&&T(a.aoMap.channel),lightMapUv:tt&&T(a.lightMap.channel),bumpMapUv:Et&&T(a.bumpMap.channel),normalMapUv:$e&&T(a.normalMap.channel),displacementMapUv:At&&T(a.displacementMap.channel),emissiveMapUv:ft&&T(a.emissiveMap.channel),metalnessMapUv:vt&&T(a.metalnessMap.channel),roughnessMapUv:Mt&&T(a.roughnessMap.channel),anisotropyMapUv:Pe&&T(a.anisotropyMap.channel),clearcoatMapUv:u&&T(a.clearcoatMap.channel),clearcoatNormalMapUv:r&&T(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&T(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&T(a.diffuseRoughnessMap.channel),iridescenceMapUv:X&&T(a.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(a.iridescenceThicknessMap.channel),sheenColorMapUv:re&&T(a.sheenColorMap.channel),sheenRoughnessMapUv:V&&T(a.sheenRoughnessMap.channel),specularMapUv:k&&T(a.specularMap.channel),specularColorMapUv:ie&&T(a.specularColorMap.channel),specularIntensityMapUv:me&&T(a.specularIntensityMap.channel),transmissionMapUv:h&&T(a.transmissionMap.channel),thicknessMapUv:G&&T(a.thicknessMap.channel),alphaMapUv:ee&&T(a.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&($e||xt),vertexNormals:!!W.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!D,useFog:a.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||W.attributes.normal===void 0&&$e===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&b.length>0,shadowMapType:e.shadowMap.type,toneMapping:Q,decodeVideoTexture:Le&&a.map.isVideoTexture===!0&&et.getTransfer(a.map.colorSpace)===Xe,decodeVideoTextureEmissive:ft&&a.emissiveMap.isVideoTexture===!0&&et.getTransfer(a.emissiveMap.colorSpace)===Xe,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===Ot,flipSided:a.side===St,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return Ee.vertexUv1s=x.has(1),Ee.vertexUv2s=x.has(2),Ee.vertexUv3s=x.has(3),x.clear(),Ee}function B(a){const p=[];if(a.shaderID?p.push(a.shaderID):(p.push(a.customVertexShaderID),p.push(a.customFragmentShaderID)),a.defines!==void 0)for(const b in a.defines)p.push(b),p.push(a.defines[b]);return a.isRawShaderMaterial===!1&&(d(p,a),c(p,a)),p.push(a.customProgramCacheKey),p.join()}function d(a,p){a.push(p.precision),a.push(p.outputColorSpace),a.push(p.envMapMode),a.push(p.envMapPMREM),a.push(p.envMapMaxLod),a.push(p.envMapSize),a.push(p.mapUv),a.push(p.alphaMapUv),a.push(p.lightMapUv),a.push(p.aoMapUv),a.push(p.bumpMapUv),a.push(p.normalMapUv),a.push(p.displacementMapUv),a.push(p.emissiveMapUv),a.push(p.metalnessMapUv),a.push(p.roughnessMapUv),a.push(p.anisotropyMapUv),a.push(p.clearcoatMapUv),a.push(p.clearcoatNormalMapUv),a.push(p.clearcoatRoughnessMapUv),a.push(p.diffuseRoughnessMapUv),a.push(p.iridescenceMapUv),a.push(p.iridescenceThicknessMapUv),a.push(p.sheenColorMapUv),a.push(p.sheenRoughnessMapUv),a.push(p.specularMapUv),a.push(p.specularColorMapUv),a.push(p.specularIntensityMapUv),a.push(p.transmissionMapUv),a.push(p.thicknessMapUv),a.push(p.combine),a.push(p.fogExp2),a.push(p.sizeAttenuation),a.push(p.morphTargetsCount),a.push(p.numSunLights),a.push(p.numDirLights),a.push(p.numPointLights),a.push(p.numSpotLights),a.push(p.numSpotLightMaps),a.push(p.numHemiLights),a.push(p.numRectAreaLights),a.push(p.numSunLightShadows),a.push(p.numDirLightShadows),a.push(p.numPointLightShadows),a.push(p.numSpotLightShadows),a.push(p.numSpotLightShadowsWithMaps),a.push(p.numLightProbeGrids),a.push(p.shadowMapType),a.push(p.toneMapping),a.push(p.numClippingPlanes),a.push(p.numClipIntersection),a.push(p.depthPacking)}function c(a,p){f.disableAll(),p.instancing&&f.enable(0),p.instancingColor&&f.enable(1),p.instancingMorph&&f.enable(2),p.matcap&&f.enable(3),p.envMap&&f.enable(4),p.normalMapObjectSpace&&f.enable(5),p.normalMapTangentSpace&&f.enable(6),p.clearcoat&&f.enable(7),p.iridescence&&f.enable(8),p.alphaTest&&f.enable(9),p.vertexColors&&f.enable(10),p.vertexAlphas&&f.enable(11),p.vertexUv1s&&f.enable(12),p.vertexUv2s&&f.enable(13),p.vertexUv3s&&f.enable(14),p.vertexTangents&&f.enable(15),p.anisotropy&&f.enable(16),p.alphaHash&&f.enable(17),p.batching&&f.enable(18),p.dispersion&&f.enable(19),p.retroreflection&&f.enable(24),p.diffuseRoughness&&f.enable(25),p.batchingColor&&f.enable(20),p.gradientMap&&f.enable(21),p.packedNormalMap&&f.enable(22),p.vertexNormals&&f.enable(23),a.push(f.mask),f.disableAll(),p.fog&&f.enable(0),p.useFog&&f.enable(1),p.flatShading&&f.enable(2),p.logarithmicDepthBuffer&&f.enable(3),p.reversedDepthBuffer&&f.enable(4),p.skinning&&f.enable(5),p.morphTargets&&f.enable(6),p.morphNormals&&f.enable(7),p.morphColors&&f.enable(8),p.premultipliedAlpha&&f.enable(9),p.shadowMapEnabled&&f.enable(10),p.doubleSided&&f.enable(11),p.flipSided&&f.enable(12),p.useDepthPacking&&f.enable(13),p.dithering&&f.enable(14),p.transmission&&f.enable(15),p.sheen&&f.enable(16),p.opaque&&f.enable(17),p.pointsUvs&&f.enable(18),p.decodeVideoTexture&&f.enable(19),p.decodeVideoTextureEmissive&&f.enable(20),p.alphaToCoverage&&f.enable(21),p.numLightProbeGrids>0&&f.enable(22),p.hasPositionAttribute&&f.enable(23),a.push(f.mask)}function E(a){const p=_[a.type];let b;if(p){const S=Ut[p];b=ao.clone(S.uniforms)}else b=a.uniforms;return b}function F(a,p){let b=y.get(p);return b!==void 0?++b.usedTimes:(b=new Yf(e,p,a,l),A.push(b),y.set(p,b)),b}function C(a){if(--a.usedTimes===0){const p=A.indexOf(a);A[p]=A[A.length-1],A.pop(),y.delete(a.cacheKey),a.destroy()}}function L(a){v.remove(a)}function m(){v.dispose()}return{getParameters:R,getProgramCacheKey:B,getUniforms:E,acquireProgram:F,releaseProgram:C,releaseShaderCache:L,programs:A,dispose:m}}function ed(){let e=new WeakMap;function n(f){return e.has(f)}function t(f){let v=e.get(f);return v===void 0&&(v={},e.set(f,v)),v}function i(f){e.delete(f)}function l(f,v,x){e.get(f)[v]=x}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function td(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ua(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function pa(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function f(_){let T=0;return _.isInstancedMesh&&(T+=2),_.isSkinnedMesh&&(T+=1),T}function v(_,T,R,B,d,c){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:T,material:R,materialVariant:f(_),groupOrder:B,renderOrder:_.renderOrder,z:d,group:c},e[n]=E):(E.id=_.id,E.object=_,E.geometry=T,E.material=R,E.materialVariant=f(_),E.groupOrder=B,E.renderOrder=_.renderOrder,E.z=d,E.group=c),n++,E}function x(_,T,R,B,d,c,E){E.reversedDepth===!0&&(d=-d);const F=v(_,T,R,B,d,c);R.transmission>0?i.push(F):R.transparent===!0?l.push(F):t.push(F)}function A(_,T,R,B,d,c){const E=v(_,T,R,B,d,c);R.transmission>0?i.unshift(E):R.transparent===!0?l.unshift(E):t.unshift(E)}function y(_,T){t.length>1&&t.sort(_||td),i.length>1&&i.sort(T||ua),l.length>1&&l.sort(T||ua)}function N(){for(let _=n,T=e.length;_<T;_++){const R=e[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:x,unshift:A,finish:N,sort:y}}function nd(){let e=new WeakMap;function n(i,l){const s=e.get(i);let f;return s===void 0?(f=new pa,e.set(i,[f])):l>=s.length?(f=new pa,s.push(f)):f=s[l],f}function t(){e=new WeakMap}return{get:n,dispose:t}}function id(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new We,color:new qe};break;case"SpotLight":t={position:new We,direction:new We,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function ad(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let rd=0;function od(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function sd(e){const n=new id,t=ad(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new We,s=new Jt,f=new Jt;function v(A){let y=0,N=0,_=0,T=0,R=0,B=0,d=0,c=0,E=0,F=0,C=0,L=0,m=0,a=0,p=0,b=0;A.sort(od);for(let O=0,z=A.length;O<z;O++){const D=A[O],W=D.color,J=D.intensity,Y=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===jt?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)y+=W.r*J,N+=W.g*J,_+=W.b*J;else if(D.isSunLight){const j=n.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[R]=te,i.sunShadowMap[R]=H;const Me=K.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[B+xe]=K.getMatrix(xe),i.sunShadowCascade[B+xe]=K._cascadeData[xe];B+=Me,R++}i.sun[T]=j,T++}else if(D.isDirectionalLight){const j=n.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[d]=te,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=D.shadow.matrix,L++}i.directional[d]=j,d++}else if(D.isSpotLight){const j=n.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(W).multiplyScalar(J),j.distance=Y,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[E]=j;const K=D.shadow;if(D.map&&(i.spotLightMap[p]=D.map,p++,K.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[E]=K.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[E]=te,i.spotShadowMap[E]=H,a++}E++}else if(D.isRectAreaLight){const j=n.get(D);j.color.copy(W).multiplyScalar(J),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[F]=j,F++}else if(D.isPointLight){const j=n.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=H,i.pointShadowMatrix[c]=D.shadow.matrix,m++}i.point[c]=j,c++}else if(D.isHemisphereLight){const j=n.get(D);j.skyColor.copy(D.color).multiplyScalar(J),j.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[C]=j,C++}}F>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=N,i.ambient[2]=_;const S=i.hash;(S.sunLength!==T||S.directionalLength!==d||S.pointLength!==c||S.spotLength!==E||S.rectAreaLength!==F||S.hemiLength!==C||S.numSunShadows!==R||S.numDirectionalShadows!==L||S.numPointShadows!==m||S.numSpotShadows!==a||S.numSpotMaps!==p)&&(i.sun.length=T,i.directional.length=d,i.spot.length=E,i.rectArea.length=F,i.point.length=c,i.hemi.length=C,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=B,i.sunShadowCascade.length=B,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+p-b,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=b,S.sunLength=T,S.directionalLength=d,S.pointLength=c,S.spotLength=E,S.rectAreaLength=F,S.hemiLength=C,S.numSunShadows=R,S.numDirectionalShadows=L,S.numPointShadows=m,S.numSpotShadows=a,S.numSpotMaps=p,i.version=rd++)}function x(A,y){let N=0,_=0,T=0,R=0,B=0,d=0;const c=y.matrixWorldInverse;for(let E=0,F=A.length;E<F;E++){const C=A[E];if(C.isSunLight){const L=i.sun[N];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(c),N++}else if(C.isDirectionalLight){const L=i.directional[_];L.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(c),_++}else if(C.isSpotLight){const L=i.spot[R];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(c),L.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(c),R++}else if(C.isRectAreaLight){const L=i.rectArea[B];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(c),f.identity(),s.copy(C.matrixWorld),s.premultiply(c),f.extractRotation(s),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),L.halfWidth.applyMatrix4(f),L.halfHeight.applyMatrix4(f),B++}else if(C.isPointLight){const L=i.point[T];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(c),T++}else if(C.isHemisphereLight){const L=i.hemi[d];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(c),d++}}}return{setup:v,setupView:x,state:i}}function ha(e){const n=new sd(e),t=[],i=[],l=[];function s(N){y.camera=N,t.length=0,i.length=0,l.length=0}function f(N){N.isLightProbeGrid?l.push(N):t.push(N)}function v(N){i.push(N)}function x(){n.setup(t),l.sort((N,_)=>N.priority-_.priority||N.id-_.id)}function A(N){n.setupView(t,N)}const y={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:y,setupLights:x,setupLightsView:A,pushLight:f,pushShadow:v}}function ld(e){let n=new WeakMap;function t(l,s=0){const f=n.get(l);let v;return f===void 0?(v=new ha(e),n.set(l,[v])):s>=f.length?(v=new ha(e),f.push(v)):v=f[s],v}function i(){n=new WeakMap}return{get:t,dispose:i}}const cd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dd=[new We(1,0,0),new We(-1,0,0),new We(0,1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1)],ud=[new We(0,-1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1),new We(0,-1,0),new We(0,-1,0)],ma=new Jt,ln=new We,Bn=new We;function pd(e,n,t){let i=new ga;const l=new ht,s=new ht,f=new gt,v=new Br,x=new Gr,A={},y=t.maxTextureSize,N={[un]:St,[St]:un,[Ot]:Ot},_=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:cd,fragmentShader:fd}),T=_.clone();T.defines.HORIZONTAL_PASS=1;const R=new qn;R.setAttribute("position",new Hr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const B=new yt(R,_),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vn;let c=this.type;this.render=function(m,a,p){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||m.length===0)return;this.type===Vr&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vn);const b=e.getRenderTarget(),S=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),z=e.state;z.setBlending(Qt),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=c!==this.type;D&&a.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=m.length;W<J;W++){const Y=m[W],H=Y.shadow;if(H===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const j=H.getFrameExtents();l.multiply(j),s.copy(H.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(s.x=Math.floor(y/j.x),l.x=s.x*j.x,H.mapSize.x=s.x),l.y>y&&(s.y=Math.floor(y/j.y),l.y=s.y*j.y,H.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new It(l.x,l.y,{format:jt,type:Ht,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new pn(l.x,l.y,Bt),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=en,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt}else Y.isPointLight?(H.map=new Zn(l.x),H.map.depthTexture=new Ma(l.x,Yt)):(H.map=new It(l.x,l.y),H.map.depthTexture=new pn(l.x,l.y,Yt)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=en,this.type===vn?(H.map.depthTexture.compareFunction=K?va:Sa,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==l.x||H.map.height!==l.y)&&H.map.setSize(l.x,l.y);const te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,p);const Me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:p.layers;for(let xe=0;xe<te;xe++){const He=H.getCamera(xe);if(Y.isPointLight){const q=H.camera,pe=H.matrix,ve=Y.distance||q.far;ve!==q.far&&(q.far=ve,q.updateProjectionMatrix()),ln.setFromMatrixPosition(Y.matrixWorld),q.position.copy(ln),Bn.copy(q.position),Bn.add(dd[xe]),q.up.copy(ud[xe]),q.lookAt(Bn),q.updateMatrixWorld(),pe.makeTranslation(-ln.x,-ln.y,-ln.z),ma.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ma,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(H.map),e.clear());const q=H.getViewport(xe);f.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),z.viewport(f)}i=H.getFrustum(xe),C(a,p,He,Y,Me,this.type)}H.isPointLightShadow!==!0&&this.type===cn&&E(H,p),H.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(b,S,O)};function E(m,a){const p=n.update(B);_.defines.VSM_SAMPLES!==m.blurSamples&&(_.defines.VSM_SAMPLES=m.blurSamples,T.defines.VSM_SAMPLES=m.blurSamples,_.needsUpdate=!0,T.needsUpdate=!0),m.mapPass===null?m.mapPass=new It(l.x,l.y,{format:jt,type:Ht}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),_.uniforms.shadow_pass.value=m.map.depthTexture,_.uniforms.resolution.value.set(m.map.width,m.map.height),_.uniforms.radius.value=m.radius,e.setRenderTarget(m.mapPass),e.clear(),e.renderBufferDirect(a,null,p,_,B,null),T.uniforms.shadow_pass.value=m.mapPass.texture,T.uniforms.resolution.value.set(m.map.width,m.map.height),T.uniforms.radius.value=m.radius,e.setRenderTarget(m.map),e.clear(),e.renderBufferDirect(a,null,p,T,B,null)}function F(m,a,p,b){let S=null;const O=p.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(O!==void 0)S=O;else if(S=p.isPointLight===!0?x:v,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const z=S.uuid,D=a.uuid;let W=A[z];W===void 0&&(W={},A[z]=W);let J=W[D];J===void 0&&(J=S.clone(),W[D]=J,a.addEventListener("dispose",L)),S=J}if(S.visible=a.visible,S.wireframe=a.wireframe,b===cn?S.side=a.shadowSide!==null?a.shadowSide:a.side:S.side=a.shadowSide!==null?a.shadowSide:N[a.side],S.alphaMap=a.alphaMap,S.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,S.map=a.map,S.clipShadows=a.clipShadows,S.clippingPlanes=a.clippingPlanes,S.clipIntersection=a.clipIntersection,S.displacementMap=a.displacementMap,S.displacementScale=a.displacementScale,S.displacementBias=a.displacementBias,S.wireframeLinewidth=a.wireframeLinewidth,S.linewidth=a.linewidth,p.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=e.properties.get(S);z.light=p}return S}function C(m,a,p,b,S,O){if(m.visible===!1)return;if(m.layers.test(S)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&O===cn)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,m.matrixWorld);const W=n.update(m),J=m.material;if(Array.isArray(J)){const Y=W.groups;for(let H=0,j=Y.length;H<j;H++){const K=Y[H],te=J[K.materialIndex];if(te&&te.visible){const Me=F(m,te,b,O);m.onBeforeShadow(e,m,a,p,W,Me,K),e.renderBufferDirect(p,null,W,Me,m,K),m.onAfterShadow(e,m,a,p,W,Me,K)}}}else if(J.visible){const Y=F(m,J,b,O);m.onBeforeShadow(e,m,a,p,W,Y,null),e.renderBufferDirect(p,null,W,Y,m,null),m.onAfterShadow(e,m,a,p,W,Y,null)}}const D=m.children;for(let W=0,J=D.length;W<J;W++)C(D[W],a,p,b,S,O)}function L(m){m.target.removeEventListener("dispose",L);for(const p in A){const b=A[p],S=m.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function hd(e,n){function t(){let h=!1;const G=new gt;let $=null;const ee=new gt(0,0,0,0);return{setMask:function(le){$!==le&&!h&&(e.colorMask(le,le,le,le),$=le)},setLocked:function(le){h=le},setClear:function(le,ce,Ae,Q,we){we===!0&&(le*=Q,ce*=Q,Ae*=Q),G.set(le,ce,Ae,Q),ee.equals(G)===!1&&(e.clearColor(le,ce,Ae,Q),ee.copy(G))},reset:function(){h=!1,$=null,ee.set(-1,0,0,0)}}}function i(){let h=!1,G=!1,$=null,ee=null,le=null;return{setReversed:function(ce){if(G!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),G=ce;const Q=le;le=null,this.setClear(Q)}},getReversed:function(){return G},setTest:function(ce){ce?he(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ce){$!==ce&&!h&&(e.depthMask(ce),$=ce)},setFunc:function(ce){if(G&&(ce=xo[ce]),ee!==ce){switch(ce){case eo:e.depthFunc(e.NEVER);break;case jr:e.depthFunc(e.ALWAYS);break;case Jr:e.depthFunc(e.LESS);break;case ci:e.depthFunc(e.LEQUAL);break;case Qr:e.depthFunc(e.EQUAL);break;case $r:e.depthFunc(e.GEQUAL);break;case Zr:e.depthFunc(e.GREATER);break;case Yr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){h=ce},setClear:function(ce){le!==ce&&(le=ce,G&&(ce=1-ce),e.clearDepth(ce))},reset:function(){h=!1,$=null,ee=null,le=null,G=!1}}}function l(){let h=!1,G=null,$=null,ee=null,le=null,ce=null,Ae=null,Q=null,we=null;return{setTest:function(Ee){h||(Ee?he(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Ee){G!==Ee&&!h&&(e.stencilMask(Ee),G=Ee)},setFunc:function(Ee,fe,De){($!==Ee||ee!==fe||le!==De)&&(e.stencilFunc(Ee,fe,De),$=Ee,ee=fe,le=De)},setOp:function(Ee,fe,De){(ce!==Ee||Ae!==fe||Q!==De)&&(e.stencilOp(Ee,fe,De),ce=Ee,Ae=fe,Q=De)},setLocked:function(Ee){h=Ee},setClear:function(Ee){we!==Ee&&(e.clearStencil(Ee),we=Ee)},reset:function(){h=!1,G=null,$=null,ee=null,le=null,ce=null,Ae=null,Q=null,we=null}}}const s=new t,f=new i,v=new l;let x={};const A=new WeakMap;let y={},N={},_={},T=new WeakMap,R=[],B=null,d=!1,c=null,E=null,F=null,C=null,L=null,m=null,a=null,p=new qe(0,0,0),b=0,S=!1,O=null,z=null,D=null,W=null,J=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=j>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),q=new gt().fromArray(xe),pe=new gt().fromArray(He);function ve(h,G,$,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(h,ce),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<$;Ae++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(G,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(G+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),f.setClear(1),v.setClear(0),he(e.DEPTH_TEST),f.setFunc(ci),$e(!1),At(di),he(e.CULL_FACE),tt(Qt);function he(h){y[h]!==!0&&(e.enable(h),y[h]=!0)}function Ie(h){y[h]!==!1&&(e.disable(h),y[h]=!1)}function mt(h,G){return h===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===G&&_[e.READ_FRAMEBUFFER]===G?!1:(e.bindFramebuffer(e.FRAMEBUFFER,G),_[e.DRAW_FRAMEBUFFER]=G,_[e.READ_FRAMEBUFFER]=G,!0):_[h]===G?!1:(e.bindFramebuffer(h,G),_[h]=G,!0)}function Le(h){return h===e.FRAMEBUFFER&&(h=e.DRAW_FRAMEBUFFER),_[h]||null}function Ke(h,G){let $=R,ee=!1;if(h){$=T.get(G),$===void 0&&($=[],T.set(G,$));const le=h.textures;if($.length!==le.length||$[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)$[ce]=e.COLOR_ATTACHMENT0+ce;$.length=le.length,ee=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,ee=!0);ee&&e.drawBuffers($)}function Ze(h){return B!==h?(e.useProgram(h),B=h,!0):!1}const ye={[sn]:e.FUNC_ADD,[hr]:e.FUNC_SUBTRACT,[pr]:e.FUNC_REVERSE_SUBTRACT};ye[To]=e.MIN,ye[Ro]=e.MAX;const ct={[Pr]:e.ZERO,[Lr]:e.ONE,[Cr]:e.SRC_COLOR,[br]:e.SRC_ALPHA,[Ar]:e.SRC_ALPHA_SATURATE,[Rr]:e.DST_COLOR,[Tr]:e.DST_ALPHA,[xr]:e.ONE_MINUS_SRC_COLOR,[Mr]:e.ONE_MINUS_SRC_ALPHA,[Er]:e.ONE_MINUS_DST_COLOR,[Sr]:e.ONE_MINUS_DST_ALPHA,[vr]:e.CONSTANT_COLOR,[gr]:e.ONE_MINUS_CONSTANT_COLOR,[_r]:e.CONSTANT_ALPHA,[mr]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(h,G,$,ee,le,ce,Ae,Q,we,Ee){if(h===Qt){d===!0&&(Ie(e.BLEND),d=!1);return}if(d===!1&&(he(e.BLEND),d=!0),h!==io){if(h!==c||Ee!==S){if((E!==sn||L!==sn)&&(e.blendEquation(e.FUNC_ADD),E=sn,L=sn),Ee)switch(h){case Sn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hi:e.blendFunc(e.ONE,e.ONE);break;case pi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je("WebGLState: Invalid blending: ",h);break}else switch(h){case Sn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case pi:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ui:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",h);break}F=null,C=null,m=null,a=null,p.set(0,0,0),b=0,c=h,S=Ee}return}le=le||G,ce=ce||$,Ae=Ae||ee,(G!==E||le!==L)&&(e.blendEquationSeparate(ye[G],ye[le]),E=G,L=le),($!==F||ee!==C||ce!==m||Ae!==a)&&(e.blendFuncSeparate(ct[$],ct[ee],ct[ce],ct[Ae]),F=$,C=ee,m=ce,a=Ae),(Q.equals(p)===!1||we!==b)&&(e.blendColor(Q.r,Q.g,Q.b,we),p.copy(Q),b=we),c=h,S=!1}function Et(h,G){h.side===Ot?Ie(e.CULL_FACE):he(e.CULL_FACE);let $=h.side===St;G&&($=!$),$e($),h.blending===Sn&&h.transparent===!1?tt(Qt):tt(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),f.setFunc(h.depthFunc),f.setTest(h.depthTest),f.setMask(h.depthWrite),s.setMask(h.colorWrite);const ee=h.stencilWrite;v.setTest(ee),ee&&(v.setMask(h.stencilWriteMask),v.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),v.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),vt(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function $e(h){O!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),O=h)}function At(h){h!==to?(he(e.CULL_FACE),h!==z&&(h===di?e.cullFace(e.BACK):h===no?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),z=h}function ft(h){h!==D&&(H&&e.lineWidth(h),D=h)}function vt(h,G,$){h?(he(e.POLYGON_OFFSET_FILL),(W!==G||J!==$)&&(W=G,J=$,f.getReversed()&&(G=-G,$=-$),e.polygonOffset(G,$))):Ie(e.POLYGON_OFFSET_FILL)}function Mt(h){h?he(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function xt(h){h===void 0&&(h=e.TEXTURE0+Y-1),te!==h&&(e.activeTexture(h),te=h)}function M(h,G,$){$===void 0&&(te===null?$=e.TEXTURE0+Y-1:$=te);let ee=Me[$];ee===void 0&&(ee={type:void 0,texture:void 0},Me[$]=ee),(ee.type!==h||ee.texture!==G)&&(te!==$&&(e.activeTexture($),te=$),e.bindTexture(h,G||be[h]),ee.type=h,ee.texture=G)}function Tt(){const h=Me[te];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function Qe(){try{e.compressedTexImage2D(...arguments)}catch(h){je("WebGLState:",h)}}function Je(){try{e.compressedTexImage3D(...arguments)}catch(h){je("WebGLState:",h)}}function ae(){try{e.texSubImage2D(...arguments)}catch(h){je("WebGLState:",h)}}function at(){try{e.texSubImage3D(...arguments)}catch(h){je("WebGLState:",h)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(h){je("WebGLState:",h)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(h){je("WebGLState:",h)}}function u(){try{e.texStorage2D(...arguments)}catch(h){je("WebGLState:",h)}}function r(){try{e.texStorage3D(...arguments)}catch(h){je("WebGLState:",h)}}function P(){try{e.texImage2D(...arguments)}catch(h){je("WebGLState:",h)}}function Z(){try{e.texImage3D(...arguments)}catch(h){je("WebGLState:",h)}}function X(h){return N[h]!==void 0?N[h]:e.getParameter(h)}function ne(h,G){N[h]!==G&&(e.pixelStorei(h,G),N[h]=G)}function re(h){q.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),q.copy(h))}function V(h){pe.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),pe.copy(h))}function k(h,G){let $=A.get(G);$===void 0&&($=new WeakMap,A.set(G,$));let ee=$.get(h);ee===void 0&&(ee=e.getUniformBlockIndex(G,h.name),e.uniformBlockBinding(G,ee,ee),$.set(h,ee))}function ie(h,G,$){const le=A.get(G).get(h);x[le]!==$&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,$),x[le]=$)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),y={},N={},te=null,Me={},_={},x={},T=new WeakMap,R=[],B=null,d=!1,c=null,E=null,F=null,C=null,L=null,m=null,a=null,p=new qe(0,0,0),b=0,S=!1,O=null,z=null,D=null,W=null,J=null,q.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),f.reset(),v.reset()}return{buffers:{color:s,depth:f,stencil:v},enable:he,disable:Ie,bindFramebuffer:mt,getBoundFramebuffer:Le,drawBuffers:Ke,useProgram:Ze,setBlending:tt,setMaterial:Et,setFlipSided:$e,setCullFace:At,setLineWidth:ft,setPolygonOffset:vt,setScissorTest:Mt,activeTexture:xt,bindTexture:M,unbindTexture:Tt,compressedTexImage2D:Qe,compressedTexImage3D:Je,texImage2D:P,texImage3D:Z,pixelStorei:ne,getParameter:X,updateUBOMapping:k,uniformBlockBinding:ie,texStorage2D:u,texStorage3D:r,texSubImage2D:ae,texSubImage3D:at,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:re,viewport:V,reset:me}}function md(e,n,t,i,l,s,f){const v=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new ht,y=new WeakMap,N=new Set;let _;const T=new WeakMap,R=new Set,B=new FinalizationRegistry(u=>R.delete(u));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,r){return d?new OffscreenCanvas(u,r):go("canvas")}function E(u,r,P){let Z=1;const X=Pe(u);if((X.width>P||X.height>P)&&(Z=P/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ne=Math.floor(Z*X.width),re=Math.floor(Z*X.height);_===void 0&&(_=c(ne,re));const V=r?c(ne,re):_;return V.width=ne,V.height=re,V.getContext("2d").drawImage(u,0,0,ne,re),Ve("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ne+"x"+re+")."),V}else return"data"in u&&Ve("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),u;return u}function F(u){return u.type===Bt&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:u.generateMipmaps}function C(u){e.generateMipmap(u)}function L(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(u,r,P,Z,X,ne=!1){if(u!==null){if(e[u]!==void 0)return e[u];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let re;Z&&(re=n.get("EXT_texture_norm16"),re||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=r;if(r===e.RED&&(P===e.FLOAT&&(V=e.R32F),P===e.HALF_FLOAT&&(V=e.R16F),P===e.UNSIGNED_BYTE&&(V=e.R8),P===e.UNSIGNED_SHORT&&re&&(V=re.R16_EXT),P===e.SHORT&&re&&(V=re.R16_SNORM_EXT)),r===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(V=e.R8UI),P===e.UNSIGNED_SHORT&&(V=e.R16UI),P===e.UNSIGNED_INT&&(V=e.R32UI),P===e.BYTE&&(V=e.R8I),P===e.SHORT&&(V=e.R16I),P===e.INT&&(V=e.R32I)),r===e.RG&&(P===e.FLOAT&&(V=e.RG32F),P===e.HALF_FLOAT&&(V=e.RG16F),P===e.UNSIGNED_BYTE&&(V=e.RG8),P===e.UNSIGNED_SHORT&&re&&(V=re.RG16_EXT),P===e.SHORT&&re&&(V=re.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(V=e.RG8UI),P===e.UNSIGNED_SHORT&&(V=e.RG16UI),P===e.UNSIGNED_INT&&(V=e.RG32UI),P===e.BYTE&&(V=e.RG8I),P===e.SHORT&&(V=e.RG16I),P===e.INT&&(V=e.RG32I)),r===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(V=e.RGB8UI),P===e.UNSIGNED_SHORT&&(V=e.RGB16UI),P===e.UNSIGNED_INT&&(V=e.RGB32UI),P===e.BYTE&&(V=e.RGB8I),P===e.SHORT&&(V=e.RGB16I),P===e.INT&&(V=e.RGB32I)),r===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),P===e.UNSIGNED_INT&&(V=e.RGBA32UI),P===e.BYTE&&(V=e.RGBA8I),P===e.SHORT&&(V=e.RGBA16I),P===e.INT&&(V=e.RGBA32I)),r===e.RGB&&(P===e.UNSIGNED_SHORT&&re&&(V=re.RGB16_EXT),P===e.SHORT&&re&&(V=re.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),r===e.RGBA){const k=ne?ya:et.getTransfer(X);P===e.FLOAT&&(V=e.RGBA32F),P===e.HALF_FLOAT&&(V=e.RGBA16F),P===e.UNSIGNED_BYTE&&(V=k===Xe?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&re&&(V=re.RGBA16_EXT),P===e.SHORT&&re&&(V=re.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function a(u,r){let P;return u?r===null||r===Yt||r===tn?P=e.DEPTH24_STENCIL8:r===Bt?P=e.DEPTH32F_STENCIL8:r===Tn&&(P=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===Yt||r===tn?P=e.DEPTH_COMPONENT24:r===Bt?P=e.DEPTH_COMPONENT32F:r===Tn&&(P=e.DEPTH_COMPONENT16),P}function p(u,r){return F(u)===!0||u.isFramebufferTexture&&u.minFilter!==Rt&&u.minFilter!==Lt?Math.log2(Math.max(r.width,r.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?r.mipmaps.length:1}function b(u){const r=new WeakRef(u);i.get(u).__ref=r,R.add(r),B.register(u,r,r)}function S(u){const r=i.get(u).__ref;r!==void 0&&(R.delete(r),B.unregister(r))}function O(u){D(u.target)}function z(u){W(u.target)}function D(u){u.removeEventListener("dispose",O),S(u),Y(u),u.isVideoTexture&&y.delete(u),u.isHTMLTexture&&N.delete(u)}function W(u){u.removeEventListener("dispose",z),S(u),j(u)}function J(){for(const u of R){const r=u.deref();r!==void 0&&(r.isRenderTarget===!0?W(r):D(r))}R.clear(),N.clear()}function Y(u){const r=i.get(u);if(r.__webglInit===void 0)return;const P=u.source,Z=T.get(P);if(Z){const X=Z[r.__cacheKey];X.usedTimes--,X.usedTimes===0&&H(u),Object.keys(Z).length===0&&T.delete(P)}i.remove(u)}function H(u){const r=i.get(u);e.deleteTexture(r.__webglTexture);const P=u.source,Z=T.get(P);delete Z[r.__cacheKey],f.memory.textures--}function j(u){const r=i.get(u);r.__depthDisposeCallback&&r.__depthDisposeCallback();const P=u.depthTexture;if(P&&P.renderTarget===u&&D(P),u.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(r.__webglFramebuffer[X]))for(let ne=0;ne<r.__webglFramebuffer[X].length;ne++)e.deleteFramebuffer(r.__webglFramebuffer[X][ne]);else e.deleteFramebuffer(r.__webglFramebuffer[X]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[X])}else{if(Array.isArray(r.__webglFramebuffer))for(let X=0;X<r.__webglFramebuffer.length;X++)e.deleteFramebuffer(r.__webglFramebuffer[X]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let X=0;X<r.__webglColorRenderbuffer.length;X++)r.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[X]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=u.textures;for(let X=0,ne=Z.length;X<ne;X++){const re=i.get(Z[X]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),f.memory.textures--),i.remove(Z[X])}i.remove(u)}let K=0;function te(){K=0}function Me(){return K}function xe(u){K=u}function He(){const u=K;return u>=l.maxTextures&&Ve("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,u}function q(u){const r=[];return r.push(u.wrapS),r.push(u.wrapT),r.push(u.wrapR||0),r.push(u.magFilter),r.push(u.minFilter),r.push(u.anisotropy),r.push(u.internalFormat),r.push(u.format),r.push(u.type),r.push(u.generateMipmaps),r.push(u.mipmapsAutoUpdate),r.push(u.premultiplyAlpha),r.push(u.flipY),r.push(u.unpackAlignment),r.push(u.colorSpace),r.join()}function pe(u,r){const P=i.get(u);if(u.isVideoTexture&&at(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&P.__version!==u.version){const Z=u.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(P,u,r);return}}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+r)}function ve(u,r){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){tt(P,u,r);return}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+r)}function be(u,r){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){tt(P,u,r);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+r)}function he(u,r){const P=i.get(u);if(u.version>0&&P.__version!==u.version){Et(P,u,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+r)}const Ie={[Dr]:e.REPEAT,[Gn]:e.CLAMP_TO_EDGE,[wr]:e.MIRRORED_REPEAT},mt={[Rt]:e.NEAREST,[wn]:e.NEAREST_MIPMAP_NEAREST,[fi]:e.NEAREST_MIPMAP_LINEAR,[Lt]:e.LINEAR,[Ur]:e.LINEAR_MIPMAP_NEAREST,[dn]:e.LINEAR_MIPMAP_LINEAR},Le={[Or]:e.NEVER,[Ea]:e.ALWAYS,[Fr]:e.LESS,[Sa]:e.LEQUAL,[yr]:e.EQUAL,[va]:e.GEQUAL,[Ir]:e.GREATER,[Nr]:e.NOTEQUAL};function Ke(u,r){let P=r.magFilter,Z=r.minFilter;if(r.type===Bt&&r.format!==en&&r.format!==Wt&&n.has("OES_texture_float_linear")===!1&&((P!==Rt||Z!==Rt&&Z!==wn)&&Ta("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Rt,Z=Z!==Rt&&Z!==Lt&&r.mipmaps.length>0?wn:Rt),e.texParameteri(u,e.TEXTURE_WRAP_S,Ie[r.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ie[r.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ie[r.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,mt[P]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,mt[Z]),r.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Le[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Rt||r.minFilter!==fi&&r.minFilter!==dn||r.type===Bt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const X=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,l.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function Ze(u,r){let P=!1;u.__webglInit===void 0&&(u.__webglInit=!0,r.addEventListener("dispose",O),b(r));const Z=r.source;let X=T.get(Z);X===void 0&&(X={},T.set(Z,X));const ne=q(r);if(ne!==u.__cacheKey){X[ne]===void 0&&(X[ne]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,P=!0),X[ne].usedTimes++;const re=X[u.__cacheKey];re!==void 0&&(X[u.__cacheKey].usedTimes--,re.usedTimes===0&&H(r)),u.__cacheKey=ne,u.__webglTexture=X[ne].texture}return P}function ye(u,r,P){return Math.floor(Math.floor(u/P)/r)}function ct(u,r,P,Z){const ne=u.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,P,Z,r.data);else{ne.sort((me,h)=>me.start-h.start);let re=0;for(let me=1;me<ne.length;me++){const h=ne[re],G=ne[me],$=h.start+h.count,ee=ye(G.start,r.width,4),le=ye(h.start,r.width,4);G.start<=$+1&&ee===le&&ye(G.start+G.count-1,r.width,4)===ee?h.count=Math.max(h.count,G.start+G.count-h.start):(++re,ne[re]=G)}ne.length=re+1;const V=t.getParameter(e.UNPACK_ROW_LENGTH),k=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let me=0,h=ne.length;me<h;me++){const G=ne[me],$=Math.floor(G.start/4),ee=Math.ceil(G.count/4),le=$%r.width,ce=Math.floor($/r.width),Ae=ee,Q=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,Q,P,Z,r.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,k),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function tt(u,r,P){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const X=Ze(u,r),ne=r.source;t.bindTexture(Z,u.__webglTexture,e.TEXTURE0+P);const re=i.get(ne);if(ne.version!==re.__version||X===!0){if(t.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const Q=et.getPrimaries(et.workingColorSpace),we=r.colorSpace===$t?null:et.getPrimaries(r.colorSpace),Ee=r.colorSpace===$t||Q===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let k=E(r.image,!1,l.maxTextureSize);k=Re(r,k);const ie=s.convert(r.format,r.colorSpace),me=s.convert(r.type);let h=m(r.internalFormat,ie,me,r.normalized,r.colorSpace,r.isVideoTexture);Ke(Z,r);let G;const $=r.mipmaps,ee=r.isVideoTexture!==!0,le=re.__version===void 0||X===!0,ce=ne.dataReady,Ae=p(r,k);if(r.isDepthTexture)h=a(r.format===Wt,r.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,h,k.width,k.height):t.texImage2D(e.TEXTURE_2D,0,h,k.width,k.height,0,ie,me,null));else if(r.isDataTexture)if($.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,$[0].width,$[0].height);for(let Q=0,we=$.length;Q<we;Q++)G=$[Q],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,G.width,G.height,ie,me,G.data):t.texImage2D(e.TEXTURE_2D,Q,h,G.width,G.height,0,ie,me,G.data);r.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,k.width,k.height),ce&&ct(r,k,ie,me)):t.texImage2D(e.TEXTURE_2D,0,h,k.width,k.height,0,ie,me,k.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,$[0].width,$[0].height,k.depth);for(let Q=0,we=$.length;Q<we;Q++)if(G=$[Q],r.format!==kt)if(ie!==null)if(ee){if(ce)if(r.layerUpdates.size>0){const Ee=qi(G.width,G.height,r.format,r.type);for(const fe of r.layerUpdates){const De=G.data.subarray(fe*Ee/G.data.BYTES_PER_ELEMENT,(fe+1)*Ee/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,fe,G.width,G.height,1,ie,De)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,G.width,G.height,k.depth,ie,G.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,h,G.width,G.height,k.depth,0,G.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,G.width,G.height,k.depth,ie,me,G.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,h,G.width,G.height,k.depth,0,ie,me,G.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,$[0].width,$[0].height);for(let Q=0,we=$.length;Q<we;Q++)G=$[Q],r.format!==kt?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,G.width,G.height,ie,G.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,h,G.width,G.height,0,G.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,G.width,G.height,ie,me,G.data):t.texImage2D(e.TEXTURE_2D,Q,h,G.width,G.height,0,ie,me,G.data)}else if(r.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,k.width,k.height,k.depth),ce)if(r.layerUpdates.size>0){const Q=qi(k.width,k.height,r.format,r.type);for(const we of r.layerUpdates){const Ee=k.data.subarray(we*Q/k.data.BYTES_PER_ELEMENT,(we+1)*Q/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,we,k.width,k.height,1,ie,me,Ee)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,h,k.width,k.height,k.depth,0,ie,me,k.data);else if(r.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,h,k.width,k.height,k.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)):t.texImage3D(e.TEXTURE_3D,0,h,k.width,k.height,k.depth,0,ie,me,k.data);else if(r.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,h,k.width,k.height);else{let Q=k.width,we=k.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,h,Q,we,0,ie,me,null),Q>>=1,we>>=1}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const Q=e.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==Q){Q.appendChild(k),N.add(r),Q.onpaint=De=>{const it=De.changedElements;for(const bt of N)it.includes(bt.image)&&(bt.needsUpdate=!0)},Q.requestPaint();return}let we;try{we=Q.getElementImageDefaultSize(k)}catch(De){if(De.name!=="InvalidStateError")throw De;Q.requestPaint();return}const Ee=Math.ceil(we.width),fe=Math.ceil(we.height);if(Ee===0||fe===0)return;(le||u.__width!==Ee||u.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),u.__width=Ee,u.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if($.length>0){if(ee&&le){const Q=Pe($[0]);t.texStorage2D(e.TEXTURE_2D,Ae,h,Q.width,Q.height)}for(let Q=0,we=$.length;Q<we;Q++)G=$[Q],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ie,me,G):t.texImage2D(e.TEXTURE_2D,Q,h,ie,me,G);r.generateMipmaps=!1}else if(ee){if(le){const Q=Pe(k);t.texStorage2D(e.TEXTURE_2D,Ae,h,Q.width,Q.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,k)}else t.texImage2D(e.TEXTURE_2D,0,h,ie,me,k);F(r)&&r.mipmapsAutoUpdate===!0&&C(Z),re.__version=ne.version,r.onUpdate&&r.onUpdate(r)}u.__version=r.version}function Et(u,r,P){if(r.image.length!==6)return;const Z=Ze(u,r),X=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+P);const ne=i.get(X);if(X.version!==ne.__version||Z===!0){t.activeTexture(e.TEXTURE0+P);const re=et.getPrimaries(et.workingColorSpace),V=r.colorSpace===$t?null:et.getPrimaries(r.colorSpace),k=r.colorSpace===$t||re===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const ie=r.isCompressedTexture||r.image[0].isCompressedTexture,me=r.image[0]&&r.image[0].isDataTexture,h=[];for(let fe=0;fe<6;fe++)!ie&&!me?h[fe]=E(r.image[fe],!0,l.maxCubemapSize):h[fe]=me?r.image[fe].image:r.image[fe],h[fe]=Re(r,h[fe]);const G=h[0],$=s.convert(r.format,r.colorSpace),ee=s.convert(r.type);let le=m(r.internalFormat,$,ee,r.normalized,r.colorSpace);const ce=r.isVideoTexture!==!0,Ae=ne.__version===void 0||Z===!0,Q=X.dataReady;let we=p(r,G);Ke(e.TEXTURE_CUBE_MAP,r);let Ee;if(r.isDepthTexture){if(le=a(r.format===Wt,r.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,G.width,G.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,G.width,G.height,0,$,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,G.width,G.height);for(let fe=0;fe<6;fe++){Ee=h[fe].mipmaps;for(let De=0;De<Ee.length;De++){const it=Ee[De];r.format!==kt?$!==null?ce?Q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,$,it.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,it.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,$,ee,it.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,$,ee,it.data)}}}else{if(Ee=r.mipmaps,ce&&Ae){Ee.length>0&&we++;const fe=Pe(h[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,h[fe].width,h[fe].height,$,ee,h[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,h[fe].width,h[fe].height,0,$,ee,h[fe].data);for(let De=0;De<Ee.length;De++){const bt=Ee[De].image[fe].image;ce?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,bt.width,bt.height,$,ee,bt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,bt.width,bt.height,0,$,ee,bt.data)}}else{ce?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,$,ee,h[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,$,ee,h[fe]);for(let De=0;De<Ee.length;De++){const it=Ee[De];ce?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,$,ee,it.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,$,ee,it.image[fe])}}}F(r)&&r.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),ne.__version=X.version,r.onUpdate&&r.onUpdate(r)}u.__version=r.version}function $e(u,r,P,Z,X,ne){const re=s.convert(P.format,P.colorSpace),V=s.convert(P.type),k=m(P.internalFormat,re,V,P.normalized,P.colorSpace),ie=i.get(r),me=i.get(P);if(me.__renderTarget=r,!ie.__hasExternalTextures){const h=Math.max(1,r.width>>ne),G=Math.max(1,r.height>>ne);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,ne,k,h,G,r.depth,0,re,V,null):t.texImage2D(X,ne,k,h,G,0,re,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),ae(r)?v.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,X,me.__webglTexture,0,Je(r)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,X,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(u,r,P){if(e.bindRenderbuffer(e.RENDERBUFFER,u),r.depthBuffer){const Z=r.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,ne=a(r.stencilBuffer,X),re=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(r)?v.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(r),ne,r.width,r.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(r),ne,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,ne,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,u)}else{const Z=r.textures;for(let X=0;X<Z.length;X++){const ne=Z[X],re=s.convert(ne.format,ne.colorSpace),V=s.convert(ne.type),k=m(ne.internalFormat,re,V,ne.normalized,ne.colorSpace);ae(r)?v.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(r),k,r.width,r.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(r),k,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,k,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(u,r,P){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(r.depthTexture);X.__renderTarget=r;const ne=Z?r.depthTexture.image[0]:r.depthTexture.image;(!X.__webglTexture||ne.width!==r.width||ne.height!==r.height)&&(ne.width=r.width,ne.height=r.height,r.depthTexture.needsUpdate=!0),Z?he(r.depthTexture,0):pe(r.depthTexture,0);const re=X.__webglTexture,V=Je(r),k=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,ie=r.depthTexture.format===Wt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===en)ae(r)?v.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,re,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,re,0);else if(r.depthTexture.format===Wt)ae(r)?v.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,re,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(u){const r=i.get(u),P=u.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==u.depthTexture){const Z=u.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const X=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),r.__depthDisposeCallback=X}r.__boundDepthTexture=Z}if(u.depthTexture&&!r.__autoAllocateDepthBuffer)if(P)for(let Z=0;Z<6;Z++)ft(r.__webglFramebuffer[Z],u,Z);else u.texture.mipmaps.length>0?ft(r.__webglFramebuffer[0],u,0):ft(r.__webglFramebuffer,u,0);else if(P){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),At(r.__webglDepthbuffer[Z],u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ne)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),At(r.__webglDepthbuffer,u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(u,r,P){const Z=i.get(u);r!==void 0&&$e(Z.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&vt(u)}function xt(u){const r=u.texture,P=i.get(u),Z=i.get(r);u.addEventListener("dispose",z),b(u);const X=u.textures,ne=u.isWebGLCubeRenderTarget===!0,re=X.length>1;if(re||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,f.memory.textures++),ne){P.__webglFramebuffer=[];for(let V=0;V<6;V++)if(r.mipmaps.length>0){P.__webglFramebuffer[V]=[];for(let k=0;k<r.mipmaps.length;k++)P.__webglFramebuffer[V][k]=e.createFramebuffer()}else P.__webglFramebuffer[V]=e.createFramebuffer()}else{if(r.mipmaps.length>0){P.__webglFramebuffer=[];for(let V=0;V<r.mipmaps.length;V++)P.__webglFramebuffer[V]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(re)for(let V=0,k=X.length;V<k;V++){const ie=i.get(X[V]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),f.memory.textures++)}if(u.samples>0&&ae(u)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let V=0;V<X.length;V++){const k=X[V];P.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[V]);const ie=s.convert(k.format,k.colorSpace),me=s.convert(k.type),h=m(k.internalFormat,ie,me,k.normalized,k.colorSpace,u.isXRRenderTarget===!0),G=Je(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,G,h,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,P.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),At(P.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,r);for(let V=0;V<6;V++)if(r.mipmaps.length>0)for(let k=0;k<r.mipmaps.length;k++)$e(P.__webglFramebuffer[V][k],u,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,k);else $e(P.__webglFramebuffer[V],u,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);F(r)?C(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(re){for(let V=0,k=X.length;V<k;V++){const ie=X[V],me=i.get(ie);let h=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(h=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(h,me.__webglTexture),Ke(h,ie),$e(P.__webglFramebuffer,u,ie,e.COLOR_ATTACHMENT0+V,h,0),F(ie)&&C(h)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,Z.__webglTexture),Ke(V,r),r.mipmaps.length>0)for(let k=0;k<r.mipmaps.length;k++)$e(P.__webglFramebuffer[k],u,r,e.COLOR_ATTACHMENT0,V,k);else $e(P.__webglFramebuffer,u,r,e.COLOR_ATTACHMENT0,V,0);F(r)?C(V):r.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&vt(u)}function M(u){const r=u.textures;for(let P=0,Z=r.length;P<Z;P++){const X=r[P];if(F(X)&&X.mipmapsAutoUpdate===!0){const ne=L(u),re=i.get(X).__webglTexture;t.bindTexture(ne,re),C(ne),t.unbindTexture()}}}const Tt=[];function Qe(u){if(u.samples>0){if(ae(u)===!1){const r=u.textures,P=u.width,Z=u.height;let X=e.COLOR_BUFFER_BIT;const ne=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(u),V=r.length>1;if(V)for(let ie=0;ie<r.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<r.length;ie++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(r[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,P,Z,0,0,P,Z,X,e.NEAREST),x===!0&&(Tt.length=0,Tt.push(e.COLOR_ATTACHMENT0+ie),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Tt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<r.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(r[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&x){const r=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function Je(u){return Math.min(l.maxSamples,u.samples)}function ae(u){const r=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function at(u){const r=f.render.frame;y.get(u)!==r&&(y.set(u,r),u.update())}function Re(u,r){const P=u.colorSpace,Z=u.format,X=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||P!==ka&&P!==$t&&(et.getTransfer(P)===Xe?(Z!==kt||X!==Nt)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",P)),r}function Pe(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(A.width=u.naturalWidth||u.width,A.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(A.width=u.displayWidth,A.height=u.displayHeight):(A.width=u.width,A.height=u.height),A}this.allocateTextureUnit=He,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=Mt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ae,this.dispose=J}function _d(e,n){function t(i,l=$t){let s;const f=et.getTransfer(l);if(i===Nt)return e.UNSIGNED_BYTE;if(i===Ca)return e.UNSIGNED_SHORT_4_4_4_4;if(i===La)return e.UNSIGNED_SHORT_5_5_5_1;if(i===oo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===so)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lo)return e.BYTE;if(i===co)return e.SHORT;if(i===Tn)return e.UNSIGNED_SHORT;if(i===Na)return e.INT;if(i===Yt)return e.UNSIGNED_INT;if(i===Bt)return e.FLOAT;if(i===Ht)return e.HALF_FLOAT;if(i===fo)return e.ALPHA;if(i===uo)return e.RGB;if(i===kt)return e.RGBA;if(i===en)return e.DEPTH_COMPONENT;if(i===Wt)return e.DEPTH_STENCIL;if(i===po)return e.RED;if(i===ba)return e.RED_INTEGER;if(i===jt)return e.RG;if(i===Aa)return e.RG_INTEGER;if(i===Ra)return e.RGBA_INTEGER;if(i===Nn||i===In||i===yn||i===Fn)if(f===Xe)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Nn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Nn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_i||i===gi||i===vi||i===Si)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_i)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Si)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ei||i===Mi||i===xi||i===Ti||i===Ri||i===Wn||i===Ai)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ei||i===Mi)return f===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ti)return s.COMPRESSED_R11_EAC;if(i===Ri)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wn)return s.COMPRESSED_RG11_EAC;if(i===Ai)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bi||i===Ci||i===Li||i===Pi||i===wi||i===Di||i===Ui||i===Ni||i===Ii||i===yi||i===Fi||i===Oi||i===Bi||i===Gi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ci)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Li)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Di)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ui)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ni)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ii)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gi)return f===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hi||i===Vi||i===Wi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Hi)return f===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ki||i===zi||i===kn||i===Xi)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===ki)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Sd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ua(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kt({vertexShader:gd,fragmentShader:vd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Pa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ed extends kr{constructor(n,t){super();const i=this;let l=null,s=1,f=null,v="local-floor",x=1,A=null,y=null,N=null,_=null,T=null,R=null;const B=typeof XRWebGLBinding<"u",d=new Sd,c={},E=t.getContextAttributes();let F=null,C=null;const L=[],m=[],a=new ht;let p=null,b=null;const S=new Dn;S.viewport=new gt;const O=new Dn;O.viewport=new gt;const z=[S,O],D=new zr;let W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=L[q];return pe===void 0&&(pe=new Un,L[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=L[q];return pe===void 0&&(pe=new Un,L[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=L[q];return pe===void 0&&(pe=new Un,L[q]=pe),pe.getHandSpace()};function Y(q){const pe=m.indexOf(q.inputSource);if(pe===-1)return;const ve=L[pe];ve!==void 0&&(ve.update(q.inputSource,q.frame,A||f),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",H),l.removeEventListener("inputsourceschange",j);for(let q=0;q<L.length;q++){const pe=m[q];pe!==null&&(m[q]=null,L[q].disconnect(pe))}W=null,J=null,d.reset();for(const q in c)delete c[q];if(n.setRenderTarget(F),T=null,_=null,N=null,l=null,C=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(a.width,a.height,!1),b!==null){const q=b.camera;q.fov=b.fov,q.zoom=b.zoom,q.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){v=q,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||f},this.setReferenceSpace=function(q){A=q},this.getBaseLayer=function(){return _!==null?_:T},this.getBinding=function(){return N===null&&B&&(N=new XRWebGLBinding(l,t)),N},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(q){if(l=q,l!==null){if(F=n.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",H),l.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(a),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;E.depth&&(he=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=E.stencil?Wt:en,be=E.stencil?tn:Yt);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};N=this.getBinding(),_=N.createProjectionLayer(Ie),l.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),C=new It(_.textureWidth,_.textureHeight,{format:kt,type:Nt,depthTexture:new pn(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};T=new XRWebGLLayer(l,t,ve),l.updateRenderState({baseLayer:T}),n.setPixelRatio(1),n.setSize(T.framebufferWidth,T.framebufferHeight,!1),C=new It(T.framebufferWidth,T.framebufferHeight,{format:kt,type:Nt,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(x),A=null,f=await l.requestReferenceSpace(v),He.setContext(l),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(q){for(let pe=0;pe<q.removed.length;pe++){const ve=q.removed[pe],be=m.indexOf(ve);be>=0&&(m[be]=null,L[be].disconnect(ve))}for(let pe=0;pe<q.added.length;pe++){const ve=q.added[pe];let be=m.indexOf(ve);if(be===-1){for(let Ie=0;Ie<L.length;Ie++)if(Ie>=m.length){m.push(ve),be=Ie;break}else if(m[Ie]===null){m[Ie]=ve,be=Ie;break}if(be===-1)break}const he=L[be];he&&he.connect(ve)}}function K(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(l===null)return;let pe=q.near,ve=q.far;d.texture!==null&&(d.depthNear>0&&(pe=d.depthNear),d.depthFar>0&&(ve=d.depthFar)),D.near=O.near=S.near=pe,D.far=O.far=S.far=ve,(W!==D.near||J!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),W=D.near,J=D.far),D.layers.mask=q.layers.mask|6,S.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;const be=q.parent,he=D.cameras;K(D,be);for(let Ie=0;Ie<he.length;Ie++)K(he[Ie],be);D.projectionMatrix.copy(S.projectionMatrix),D.projectionMatrixInverse.copy(S.projectionMatrixInverse),b===null&&q.isPerspectiveCamera&&(b={camera:q,fov:q.fov,zoom:q.zoom}),te(q,D,be)};function te(q,pe,ve){ve===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(_===null&&T===null))return x},this.setFoveation=function(q){x=q,_!==null&&(_.fixedFoveation=q),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(q){return c[q]};let Me=null;function xe(q,pe){if(y=pe.getViewerPose(A||f),R=pe,y!==null){const ve=y.views;T!==null&&(n.setRenderTargetFramebuffer(C,T.framebuffer),n.setRenderTarget(C));let be=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Le=0;Le<ve.length;Le++){const Ke=ve[Le];let Ze=null;if(T!==null)Ze=T.getViewport(Ke);else{const ct=N.getViewSubImage(_,Ke);Ze=ct.viewport,Le===0&&(n.setRenderTargetTextures(C,ct.colorTexture,ct.depthStencilTexture),n.setRenderTarget(C))}let ye=z[Le];ye===void 0&&(ye=new Dn,ye.layers.enable(Le),ye.viewport=new gt,z[Le]=ye),ye.matrix.fromArray(Ke.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ke.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Le===0&&(D.matrix.copy(ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(ye)}const he=l.enabledFeatures;if(he&&he.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&B){N=i.getBinding();const Le=N.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&d.init(Le,l.renderState)}if(he&&he.includes("camera-access")&&B){n.state.unbindTexture(),N=i.getBinding();for(let Le=0;Le<ve.length;Le++){const Ke=ve[Le].camera;if(Ke){let Ze=c[Ke];Ze||(Ze=new Ua,c[Ke]=Ze);const ye=N.getCameraImage(Ke);Ze.sourceTexture=ye}}}}for(let ve=0;ve<L.length;ve++){const be=m[ve],he=L[ve];be!==null&&he!==void 0&&he.update(be,pe,A||f)}Me&&Me(q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),R=null}const He=new Xa;He.setAnimationLoop(xe),this.setAnimationLoop=function(q){Me=q},this.dispose=function(){}}}const Md=new Jt,nr=new Oe;nr.set(-1,0,0,0,1,0,0,0,1);function xd(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,wa(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function l(d,c,E,F,C){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(d,c):c.isMeshLambertMaterial?(s(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(d,c),N(d,c)):c.isMeshPhongMaterial?(s(d,c),y(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(d,c),_(d,c),c.isMeshPhysicalMaterial&&T(d,c,C)):c.isMeshMatcapMaterial?(s(d,c),R(d,c)):c.isMeshDepthMaterial?s(d,c):c.isMeshDistanceMaterial?(s(d,c),B(d,c)):c.isMeshNormalMaterial?s(d,c):c.isLineBasicMaterial?(f(d,c),c.isLineDashedMaterial&&v(d,c)):c.isPointsMaterial?x(d,c,E,F):c.isSpriteMaterial?A(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===St&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===St&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const E=n.get(c),F=E.envMap,C=E.envMapRotation;F&&(d.envMap.value=F,d.envMapRotation.value.setFromMatrix4(Md.makeRotationFromEuler(C)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(nr),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function f(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function v(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function x(d,c,E,F){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*E,d.scale.value=F*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function A(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function y(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function N(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function _(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function T(d,c,E){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===St&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function R(d,c){c.matcap&&(d.matcap.value=c.matcap)}function B(d,c){const E=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function Td(e,n,t,i){let l={},s={};function f(E,F){const C=F.program;i.uniformBlockBinding(E,C,l[E.id])}function v(E,F){let C=l[E.id];C===void 0&&(R(E),C=x(E),l[E.id]=C,E.addEventListener("dispose",d));const L=F.program;i.updateUBOMapping(E,L);const m=n.render.frame;s[E.id]!==m&&(A(E),s[E.id]=m)}function x(E){const F=e.createBuffer(),C=E.__size,L=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,F),e.bufferData(e.UNIFORM_BUFFER,C,L),e.bindBuffer(e.UNIFORM_BUFFER,null),F}function A(E){const F=l[E.id],C=E.uniforms,L=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let m=0,a=C.length;m<a;m++){const p=C[m];if(Array.isArray(p))for(let b=0,S=p.length;b<S;b++)y(p[b],m,b,L);else y(p,m,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function y(E,F,C,L){if(_(E,F,C,L)===!0){const m=E.__offset,a=E.value;if(Array.isArray(a)){let p=0;for(let b=0;b<a.length;b++){const S=a[b],O=B(S,!0);N(S,E.__data,p),p+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else N(a,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,E.__data)}}function N(E,F,C){typeof E=="number"||typeof E=="boolean"?F[C]=E:E.isMatrix3?(F[C]=E.elements[0],F[C+1]=E.elements[1],F[C+2]=E.elements[2],F[C+3]=0,F[C+4]=E.elements[3],F[C+5]=E.elements[4],F[C+6]=E.elements[5],F[C+7]=0,F[C+8]=E.elements[6],F[C+9]=E.elements[7],F[C+10]=E.elements[8],F[C+11]=0):ArrayBuffer.isView(E)?F.set(E.subarray(0,F.length-C),C):E.toArray(F,C)}function _(E,F,C,L){const m=E.value,a=F+"_"+C;if(Array.isArray(m)){L[a]===void 0&&(L[a]=[]);const p=L[a];let b=!1;for(let S=0;S<m.length;S++)T(m[S],p,S)===!0&&(b=!0);return b}return T(m,L,a)}function T(E,F,C){if(F[C]===void 0)return typeof E=="number"||typeof E=="boolean"?F[C]=E:ArrayBuffer.isView(E)?F[C]=E.slice():F[C]=E.clone(),!0;{const L=F[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return F[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(L.equals(E)===!1)return L.copy(E),!0}}return!1}function R(E){const F=E.uniforms;let C=0;const L=16;for(let a=0,p=F.length;a<p;a++){const b=Array.isArray(F[a])?F[a]:[F[a]];for(let S=0,O=b.length;S<O;S++){const z=b[S],D=Array.isArray(z.value)?z.value:[z.value],W=Array.isArray(F[a])||Array.isArray(z.value);let J=C;for(let H=0,j=D.length;H<j;H++){const K=D[H],te=B(K,W),Me=C%L,xe=Me%te.boundary,He=Me+xe;C+=xe,He!==0&&L-He<te.storage&&(C+=L-He),H===0&&(J=C),C+=te.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((C-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}const m=C%L;return m>0&&(C+=L-m),E.__size=C,E.__cache={},this}function B(E,F){const C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),F===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function d(E){const F=E.target;F.removeEventListener("dispose",d),e.deleteBuffer(l[F.id]),delete l[F.id],delete s[F.id]}function c(){for(const E in l)e.deleteBuffer(l[E]);l={},s={}}return{bind:f,update:v,dispose:c}}const Rd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dt=null;function Ad(){return Dt===null&&(Dt=new qr(Rd,16,16,jt,Ht),Dt.name="DFG_LUT",Dt.minFilter=Lt,Dt.magFilter=Lt,Dt.wrapS=Gn,Dt.wrapT=Gn,Dt.generateMipmaps=!1,Dt.needsUpdate=!0),Dt}class bd{constructor(n={}){const{canvas:t=cr(),context:i=null,depth:l=!0,stencil:s=!1,alpha:f=!1,antialias:v=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:A=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:_=!1,outputBufferType:T=Nt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=f;const B=T,d=new Set([Ra,Aa,ba]),c=new Set([Nt,Yt,Tn,tn,Ca,La]),E=new Uint32Array(4),F=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let L=null,m=null;const a=[],p=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let O=!1,z=null,D=null,W=null,J=null;this._outputColorSpace=_a;let Y=0,H=0,j=null,K=-1,te=null;const Me=new gt,xe=new gt;let He=null;const q=new qe(0);let pe=0,ve=t.width,be=t.height,he=1,Ie=null,mt=null;const Le=new gt(0,0,ve,be),Ke=new gt(0,0,ve,be);let Ze=!1;const ye=new ga,ct=new dr;let tt=!1,Et=!1;const $e=new Jt,At=new We,ft=new gt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function xt(){return j===null?he:1}let M=i;function Tt(o,g){return t.getContext(o,g)}let Qe,Je,ae,at,Re,Pe,u,r,P,Z,X,ne,re,V,k,ie,me,h,G,$,ee,le,ce;try{const o={alpha:!0,depth:l,stencil:s,antialias:v,premultipliedAlpha:x,preserveDrawingBuffer:A,powerPreference:y,failIfMajorPerformanceCaveat:N};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fr}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),M===null){const g="webgl2";if(M=Tt(g,o),M===null)throw Tt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(o){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),je("WebGLRenderer: "+o.message),o}function Ae(){Qe=new Lc(M),Qe.init(),ee=new _d(M,Qe),Je=new gc(M,Qe,n,ee),ae=new hd(M,Qe),Je.reversedDepthBuffer&&_&&ae.buffers.depth.setReversed(!0),D=M.createFramebuffer(),W=M.createFramebuffer(),J=M.createFramebuffer(),at=new Dc(M),Re=new ed,Pe=new md(M,Qe,ae,Re,Je,ee,at),u=new Cc(S),r=new Po(M),le=new mc(M,r),P=new Pc(M,r,at,le),Z=new Nc(M,P,r,le,at),h=new Uc(M,Je,Pe),k=new vc(Re),X=new jf(S,u,Qe,Je,le,k),ne=new xd(S,Re),re=new nd,V=new ld(Qe),me=new hc(S,u,ae,Z,R,x),ie=new pd(S,Z,Je),ce=new Td(M,at,Je,ae),G=new _c(M,Qe,at),$=new wc(M,Qe,at),at.programs=X.programs,S.capabilities=Je,S.extensions=Qe,S.properties=Re,S.renderLists=re,S.shadowMap=ie,S.state=ae,S.info=at}B!==Nt&&(b=new yc(B,t.width,t.height,v,l,s));const Q=new Ed(S,M);this.xr=Q,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const o=Qe.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=Qe.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(o){o===void 0||o===he||(he=o,this.setSize(ve,be,!1))},this.getSize=function(o){return o.set(ve,be)},this.setSize=function(o,g,I=!0){if(Q.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=o,be=g,t.width=Math.floor(o*he),t.height=Math.floor(g*he),I===!0&&(t.style.width=o+"px",t.style.height=g+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.getDrawingBufferSize=function(o){return o.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(o,g,I){ve=o,be=g,he=I,t.width=Math.floor(o*I),t.height=Math.floor(g*I),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.setEffects=function(o){if(B===Nt){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let g=0;g<o.length;g++)if(o[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(Me)},this.getViewport=function(o){return o.copy(Le)},this.setViewport=function(o,g,I,w){o.isVector4?Le.set(o.x,o.y,o.z,o.w):Le.set(o,g,I,w),ae.viewport(Me.copy(Le).multiplyScalar(xt()).round())},this.getScissor=function(o){return o.copy(Ke)},this.setScissor=function(o,g,I,w){o.isVector4?Ke.set(o.x,o.y,o.z,o.w):Ke.set(o,g,I,w),ae.scissor(xe.copy(Ke).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(o){ae.setScissorTest(Ze=o)},this.setOpaqueSort=function(o){Ie=o},this.setTransparentSort=function(o){mt=o},this.getClearColor=function(o){return o.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(o=!0,g=!0,I=!0){let w=0;if(o){let U=!1;if(j!==null){const oe=j.texture.format;U=d.has(oe)}if(U){const oe=j.texture.type,_e=c.has(oe),se=me.getClearColor(),ue=me.getClearAlpha(),Te=se.r,Ce=se.g,Fe=se.b;_e?(E[0]=Te,E[1]=Ce,E[2]=Fe,E[3]=ue,M.clearBufferuiv(M.COLOR,0,E)):(F[0]=Te,F[1]=Ce,F[2]=Fe,F[3]=ue,M.clearBufferiv(M.COLOR,0,F))}else w|=M.COLOR_BUFFER_BIT}g&&(w|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(w|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w!==0&&M.clear(w)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),z=o},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),b!==null&&b.dispose(),me.dispose(),re.dispose(),V.dispose(),Pe.dispose(),Re.dispose(),u.dispose(),Z.dispose(),P.dispose(),le.dispose(),ce.dispose(),X.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Qn),Q.removeEventListener("sessionend",Jn),zt.stop()};function we(o){o.preventDefault(),si("WebGLRenderer: Context Lost."),O=!0}function Ee(){si("WebGLRenderer: Context Restored."),O=!1;const o=at.autoReset,g=ie.enabled,I=ie.autoUpdate,w=ie.needsUpdate,U=ie.type;Ae(),at.autoReset=o,ie.enabled=g,ie.autoUpdate=I,ie.needsUpdate=w,ie.type=U}function fe(o){je("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function De(o){const g=o.target;g.removeEventListener("dispose",De),it(g)}function it(o){bt(o),Re.remove(o)}function bt(o){const g=Re.get(o).programs;g!==void 0&&(g.forEach(function(I){X.releaseProgram(I)}),(o.isShaderMaterial||o.isNodeMaterial)&&X.releaseShaderCache(o))}this.renderBufferDirect=function(o,g,I,w,U,oe){g===null&&(g=vt);const _e=U.isMesh&&U.matrixWorld.determinantAffine()<0,se=or(o,g,I,w,U);ae.setMaterial(w,_e);let ue=I.index,Te=1;if(w.wireframe===!0){if(ue=P.getWireframeAttribute(I),ue===void 0)return;Te=2}const Ce=I.drawRange,Fe=I.attributes.position;let Se=Ce.start*Te,Ne=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ne=Math.min(Ne,(oe.start+oe.count)*Te)),ue!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,ue.count)):Fe!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Fe.count));const nt=Ne-Se;if(nt<0||nt===1/0)return;le.setup(U,w,se,I,ue);let ze,ke=G;if(ue!==null&&(ze=r.get(ue),ke=$,ke.setIndex(ze)),U.isMesh)w.wireframe===!0?(ae.setLineWidth(w.wireframeLinewidth*xt()),ke.setMode(M.LINES)):ke.setMode(M.TRIANGLES);else if(U.isLine){let dt=w.linewidth;dt===void 0&&(dt=1),ae.setLineWidth(dt*xt()),U.isLineSegments?ke.setMode(M.LINES):U.isLineLoop?ke.setMode(M.LINE_LOOP):ke.setMode(M.LINE_STRIP)}else U.isPoints?ke.setMode(M.POINTS):U.isSprite&&ke.setMode(M.TRIANGLES);if(U.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))ke.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const dt=U._multiDrawStarts,ge=U._multiDrawCounts,pt=U._multiDrawCount,Ge=ue?r.get(ue).bytesPerElement:1,Xt=Re.get(w).currentProgram.getUniforms();for(let ut=0;ut<pt;ut++)Xt.setValue(M,"_gl_DrawID",ut),ke.render(dt[ut]/Ge,ge[ut])}else if(U.isInstancedMesh)ke.renderInstances(Se,nt,U.count);else if(I.isInstancedBufferGeometry){const dt=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,ge=Math.min(I.instanceCount,dt);ke.renderInstances(Se,nt,ge)}else ke.render(Se,nt)};function $n(o,g,I,w){z!==null&&o.isNodeMaterial&&z.setObject(w,o),tt===!0&&k.setState(o,I,!1),o.transparent===!0&&o.side===Ot&&o.forceSinglePass===!1?(o.side=St,o.needsUpdate=!0,on(o,g,w),o.side=un,o.needsUpdate=!0,on(o,g,w),o.side=Ot):on(o,g,w)}this.compile=function(o,g,I=null){I===null&&(I=o),z!==null&&z.renderStart(o,g,I),m=V.get(I),m.init(g),p.push(m),I.traverseVisible(function(U){U.isLight&&U.layers.test(g.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),o!==I&&o.traverseVisible(function(U){U.isLight&&U.layers.test(g.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights(),z!==null&&z.updateLights(m.state.lightsArray),Et=this.localClippingEnabled,tt=k.init(this.clippingPlanes,Et),tt===!0&&k.setGlobalState(this.clippingPlanes,g),z!==null&&ie.render(m.state.shadowsArray,I,g);const w=new Set;return o.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const oe=U.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];$n(se,I,g,U),w.add(se)}else $n(oe,I,g,U),w.add(oe)}),m=p.pop(),z!==null&&z.renderEnd(),w},this.compileAsync=function(o,g,I=null){const w=this.compile(o,g,I);return new Promise(U=>{function oe(){if(w.forEach(function(_e){const ue=Re.get(_e).currentProgram;(ue===void 0||ue.isReady())&&w.delete(_e)}),w.size===0){U(o);return}setTimeout(oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ln=null;function ar(o){Ln&&Ln(o)}function Qn(){zt.stop()}function Jn(){zt.start()}const zt=new Xa;zt.setAnimationLoop(ar),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(o){Ln=o,Q.setAnimationLoop(o),o===null?zt.stop():zt.start()},Q.addEventListener("sessionstart",Qn),Q.addEventListener("sessionend",Jn),this.render=function(o,g){if(g!==void 0&&g.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(o,g);const I=Q.enabled===!0&&Q.isPresenting===!0,w=b!==null&&(j===null||I)&&b.begin(S,j);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(g),g=Q.getCamera()),o.isScene===!0&&o.onBeforeRender(S,o,g,j),m=V.get(o,p.length),m.init(g),m.state.textureUnits=Pe.getTextureUnits(),p.push(m),$e.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?ct.setFromArrayCamera(g):ye.setFromProjectionMatrix($e,li,g.reversedDepth),Et=this.localClippingEnabled,tt=k.init(this.clippingPlanes,Et),L=re.get(o,a.length),L.init(),a.push(L),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){const _e=S.xr.getDepthSensingMesh();_e!==null&&Pn(_e,g,-1/0,S.sortObjects)}Pn(o,g,0,S.sortObjects),L.finish(),z!==null&&z.updateLights(m.state.lightsArray),S.sortObjects===!0&&L.sort(Ie,mt),Mt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Mt&&me.addToRenderList(L,o),this.info.autoReset===!0&&this.info.reset(),tt===!0&&k.beginShadows();const U=m.state.shadowsArray;if(ie.render(U,o,g),tt===!0&&k.endShadows(),(w&&b.hasRenderPass())===!1){const _e=L.opaque,se=L.transmissive;if(m.setupLights(),g.isArrayCamera){const ue=g.cameras;if(se.length>0)for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Fe=ue[Te];ei(_e,se,o,Fe)}Mt&&me.render(o);for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Fe=ue[Te];jn(L,o,Fe,Fe.viewport)}}else se.length>0&&ei(_e,se,o,g),Mt&&me.render(o),jn(L,o,g)}j!==null&&H===0&&(Pe.updateMultisampleRenderTarget(j),Pe.updateRenderTargetMipmap(j)),w&&b.end(S),o.isScene===!0&&o.onAfterRender(S,o,g),le.resetDefaultState(),K=-1,te=null,p.pop(),p.length>0?(m=p[p.length-1],Pe.setTextureUnits(m.state.textureUnits),tt===!0&&k.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,a.pop(),a.length>0?L=a[a.length-1]:L=null,z!==null&&z.renderEnd()};function Pn(o,g,I,w){if(o.visible===!1)return;if(o.layers.test(g.layers)){if(o.isGroup)I=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(g);else if(o.isLight)m.pushLight(o),o.castShadow&&m.pushShadow(o);else if(o.isSprite){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){w&&ft.setFromMatrixPosition(o.matrixWorld).applyMatrix4($e);const se=Z.update(o),ue=o.material;ue.visible&&L.push(o,se,ue,I,ft.z,null,g)}}else if(o.isMesh||o.isLine||o.isPoints){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){const se=Z.update(o),ue=o.material;if(w&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),ft.copy(o.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ft.copy(se.boundingSphere.center)),ft.applyMatrix4(o.matrixWorld).applyMatrix4($e)),Array.isArray(ue)){const Te=se.groups;for(let Ce=0,Fe=Te.length;Ce<Fe;Ce++){const Se=Te[Ce],Ne=ue[Se.materialIndex];Ne&&Ne.visible&&L.push(o,se,Ne,I,ft.z,Se,g)}}else ue.visible&&L.push(o,se,ue,I,ft.z,null,g)}}}const oe=o.children;for(let _e=0,se=oe.length;_e<se;_e++)Pn(oe[_e],g,I,w)}function jn(o,g,I,w){const{opaque:U,transmissive:oe,transparent:_e}=o;m.setupLightsView(I),tt===!0&&k.setGlobalState(S.clippingPlanes,I),w&&ae.viewport(Me.copy(w)),U.length>0&&hn(U,g,I),oe.length>0&&hn(oe,g,I),_e.length>0&&hn(_e,g,I),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ei(o,g,I,w){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[w.id]===void 0){const Se=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[w.id]=new It(1,1,{generateMipmaps:!0,type:Se?Ht:Nt,minFilter:dn,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const oe=m.state.transmissionRenderTarget[w.id],_e=w.viewport||Me;oe.setSize(_e.z*S.transmissionResolutionScale,_e.w*S.transmissionResolutionScale);const se=S.getRenderTarget(),ue=S.getActiveCubeFace(),Te=S.getActiveMipmapLevel();S.setRenderTarget(oe),S.getClearColor(q),pe=S.getClearAlpha(),pe<1&&S.setClearColor(16777215,.5),S.clear(),Mt&&me.render(I);const Ce=S.toneMapping;S.toneMapping=Gt;const Fe=w.viewport;if(w.viewport!==void 0&&(w.viewport=void 0),m.setupLightsView(w),tt===!0&&k.setGlobalState(S.clippingPlanes,w),hn(o,I,w),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ne=0,nt=g.length;Ne<nt;Ne++){const ze=g[Ne],{object:ke,geometry:dt,material:ge,group:pt}=ze;if(ge.side===Ot&&ke.layers.test(w.layers)){const Ge=ge.side;ge.side=St,ge.needsUpdate=!0,ti(ke,I,w,dt,ge,pt),ge.side=Ge,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}S.setRenderTarget(se,ue,Te),S.setClearColor(q,pe),Fe!==void 0&&(w.viewport=Fe),S.toneMapping=Ce}function hn(o,g,I){const w=g.isScene===!0?g.overrideMaterial:null;for(let U=0,oe=o.length;U<oe;U++){const _e=o[U],{object:se,geometry:ue,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&w!==null&&(Ce=w),se.layers.test(I.layers)&&ti(se,g,I,ue,Ce,Te)}}function ti(o,g,I,w,U,oe){z!==null&&U.isNodeMaterial&&z.setObject(o,U),o.onBeforeRender(S,g,I,w,U,oe),o.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),U.onBeforeRender(S,g,I,w,o,oe),U.transparent===!0&&U.side===Ot&&U.forceSinglePass===!1?(U.side=St,U.needsUpdate=!0,S.renderBufferDirect(I,g,w,U,o,oe),U.side=un,U.needsUpdate=!0,S.renderBufferDirect(I,g,w,U,o,oe),U.side=Ot):S.renderBufferDirect(I,g,w,U,o,oe),o.onAfterRender(S,g,I,w,U,oe)}function ni(o){let g=0;for(const I of o)I.texture!==null&&g++;return g}function on(o,g,I){g.isScene!==!0&&(g=vt);const w=Re.get(o),U=m.state.lights,oe=m.state.shadowsArray,_e=U.state.version,se=X.getParameters(o,U.state,oe,g,I,m.state.lightProbeGridArray),ue=X.getProgramCacheKey(se);let Te=w.programs;w.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?g.environment:null,w.fog=g.fog;const Ce=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;w.envMap=u.get(o.envMap||w.environment,Ce),w.envMapRotation=w.environment!==null&&o.envMap===null?g.environmentRotation:o.envMapRotation,Te===void 0&&(o.addEventListener("dispose",De),Te=new Map,w.programs=Te,w.programVariants=new Map);let Fe=Te.get(ue);if(Fe!==void 0){if(w.currentProgram===Fe&&w.lightsStateVersion===_e)return ai(o,se),Fe}else se.uniforms=X.getUniforms(o),z!==null&&o.isNodeMaterial&&z.build(o,I,se),o.onBeforeCompile(se,S),Fe=X.acquireProgram(se,ue),Te.set(ue,Fe),w.uniforms=se.uniforms;const Se=w.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(Se.clippingPlanes=k.uniform),ai(o,se),w.needsLights=lr(o),w.lightsStateVersion=_e,w.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.sunLights.value=U.state.sun,Se.sunLightShadows.value=U.state.sunShadow,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.sunShadowMatrix.value=U.state.sunShadowMatrix,Se.sunShadowCascade.value=U.state.sunShadowCascade,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),w.numLightProbeGrids=ni(m.state.lightProbeGridArray),w.currentProgram=Fe,w.uniformsList=null,Fe}function rr(o,g,I,w,U){const oe=Re.get(o),_e=oe.currentProgram.id+","+w+","+U;let se=oe.programVariants.get(_e);return se===void 0?(se=on(o,g,I),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=w,oe.toneMapping=U),se}function ii(o){if(o.uniformsList===null){const g=o.currentProgram.getUniforms();o.uniformsList=xn.seqWithValue(g.seq,o.uniforms)}return o.uniformsList}function ai(o,g){const I=Re.get(o);I.outputColorSpace=g.outputColorSpace,I.batching=g.batching,I.batchingColor=g.batchingColor,I.instancing=g.instancing,I.instancingColor=g.instancingColor,I.instancingMorph=g.instancingMorph,I.skinning=g.skinning,I.morphTargets=g.morphTargets,I.morphNormals=g.morphNormals,I.morphColors=g.morphColors,I.morphTargetsCount=g.morphTargetsCount,I.numClippingPlanes=g.numClippingPlanes,I.numIntersection=g.numClipIntersection,I.vertexAlphas=g.vertexAlphas,I.vertexTangents=g.vertexTangents,I.toneMapping=g.toneMapping}function or(o,g,I,w,U){g.isScene!==!0&&(g=vt),Pe.resetTextureUnits();const oe=g.fog,_e=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?g.environment:null,se=j===null?S.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:et.workingColorSpace,ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Te=u.get(w.envMap||_e,ue),Ce=w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Fe=!!I.attributes.tangent&&(!!w.normalMap||w.anisotropy>0),Se=!!I.morphAttributes.position,Ne=!!I.morphAttributes.normal,nt=!!I.morphAttributes.color;let ze=Gt;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=S.toneMapping);const ke=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,dt=ke!==void 0?ke.length:0,ge=Re.get(w),pt=m.state.lights;if(tt===!0&&(Et===!0||o!==te)){const Ye=o===te&&w.id===K;k.setState(w,o,Ye)}let Ge=!1,Xt=!1;w.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==pt.state.version||U.isBatchedMesh&&ge.batching===!1||!U.isBatchedMesh&&ge.batching===!0||U.isBatchedMesh&&ge.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&ge.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&ge.instancing===!1||!U.isInstancedMesh&&ge.instancing===!0||U.isSkinnedMesh&&ge.skinning===!1||!U.isSkinnedMesh&&ge.skinning===!0||U.isInstancedMesh&&ge.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ge.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ge.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ge.instancingMorph===!1&&U.morphTexture!==null||ge.envMap!==Te||w.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==k.numPlanes||ge.numIntersection!==k.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Fe||ge.morphTargets!==Se||ge.morphNormals!==Ne||ge.morphColors!==nt||ge.morphTargetsCount!==dt||ge.numLightProbeGrids!==ni(m.state.lightProbeGridArray)?Ge=!0:(ge.outputColorSpace!==se||ge.toneMapping!==ze)&&(Xt=!0):(Ge=!0,ge.__version=w.version);let ut=ge.currentProgram;(Ge===!0||Xt===!0)&&(ut=Xt===!0?rr(w,g,U,se,ze):on(w,g,U),z&&w.isNodeMaterial&&z.onUpdateProgram(w,ut,ge));let mn=!1,Vt=!1,qt=!1;const Be=ut.getUniforms(),lt=ge.uniforms;if(ae.useProgram(ut.program)&&(mn=!0,Vt=!0,qt=!0),w.id!==K&&(K=w.id,Vt=!0),mn||te!==o){ae.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Be.setValue(M,"projectionMatrix",o.projectionMatrix),Be.setValue(M,"viewMatrix",o.matrixWorldInverse);const rt=Be.map.cameraPosition;rt!==void 0&&rt.setValue(M,At.setFromMatrixPosition(o.matrixWorld)),Je.logarithmicDepthBuffer&&Be.setValue(M,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(w.isMeshPhongMaterial||w.isMeshToonMaterial||w.isMeshLambertMaterial||w.isMeshBasicMaterial||w.isMeshStandardMaterial||w.isShaderMaterial)&&Be.setValue(M,"isOrthographic",o.isOrthographicCamera===!0),te!==o&&(te=o,Vt=!0,qt=!0)}if(ge.needsLights&&(pt.state.sunShadowMap.length>0&&Be.setValue(M,"sunShadowMap",pt.state.sunShadowMap,Pe),pt.state.directionalShadowMap.length>0&&Be.setValue(M,"directionalShadowMap",pt.state.directionalShadowMap,Pe),pt.state.spotShadowMap.length>0&&Be.setValue(M,"spotShadowMap",pt.state.spotShadowMap,Pe),pt.state.pointShadowMap.length>0&&Be.setValue(M,"pointShadowMap",pt.state.pointShadowMap,Pe)),U.isSkinnedMesh){Be.setOptional(M,U,"bindMatrix"),Be.setOptional(M,U,"bindMatrixInverse");const Ye=U.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Be.setValue(M,"boneTexture",Ye.boneTexture,Pe))}U.isBatchedMesh&&(Be.setOptional(M,U,"batchingTexture"),Be.setValue(M,"batchingTexture",U._matricesTexture,Pe),Be.setOptional(M,U,"batchingIdTexture"),Be.setValue(M,"batchingIdTexture",U._indirectTexture,Pe),Be.setOptional(M,U,"batchingColorTexture"),U._colorsTexture!==null&&Be.setValue(M,"batchingColorTexture",U._colorsTexture,Pe));const Ct=I.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&h.update(U,I,ut),(Vt||ge.receiveShadow!==U.receiveShadow)&&(ge.receiveShadow=U.receiveShadow,Be.setValue(M,"receiveShadow",U.receiveShadow)),(w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial)&&w.envMap===null&&g.environment!==null&&(lt.envMapIntensity.value=g.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=Ad()),Vt){if(Be.setValue(M,"toneMappingExposure",S.toneMappingExposure),ge.needsLights&&sr(lt,qt),oe&&w.fog===!0&&ne.refreshFogUniforms(lt,oe),ne.refreshMaterialUniforms(lt,w,he,be,m.state.transmissionRenderTarget[o.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Ye=C;let rt=0;for(const Pt of m.state.lightProbeGridArray)Pt.texture!==null&&(Ye.textures[rt]=Pt.texture,Ye.min[rt]=Pt.boundingBox.min,Ye.max[rt]=Pt.boundingBox.max,Ye.resolution[rt]=Pt.resolution,Ye.intensity[rt]=Pt.intensity,rt++);for(const Pt in Ye)Ye[Pt].length=rt;lt.probesSH.value=Ye.textures,lt.probesMin.value=Ye.min,lt.probesMax.value=Ye.max,lt.probesResolution.value=Ye.resolution,lt.probesIntensity.value=Ye.intensity}xn.upload(M,ii(ge),lt,Pe)}if(w.isShaderMaterial&&w.uniformsNeedUpdate===!0&&(xn.upload(M,ii(ge),lt,Pe),w.uniformsNeedUpdate=!1),w.isSpriteMaterial&&Be.setValue(M,"center",U.center),Be.setValue(M,"modelViewMatrix",U.modelViewMatrix),Be.setValue(M,"normalMatrix",U.normalMatrix),Be.setValue(M,"modelMatrix",U.matrixWorld),w.uniformsGroups!==void 0){const Ye=w.uniformsGroups;for(let rt=0,Pt=Ye.length;rt<Pt;rt++){const oi=Ye[rt];ce.update(oi,ut),ce.bind(oi,ut)}}return ut}function sr(o,g){o.ambientLightColor.needsUpdate=g,o.sunLights.needsUpdate=g,o.sunLightShadows.needsUpdate=g,o.directionalLights.needsUpdate=g,o.directionalLightShadows.needsUpdate=g,o.pointLights.needsUpdate=g,o.pointLightShadows.needsUpdate=g,o.spotLights.needsUpdate=g,o.spotLightShadows.needsUpdate=g,o.rectAreaLights.needsUpdate=g,o.hemisphereLights.needsUpdate=g}function lr(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(o,g,I){const w=Re.get(o);w.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,w.__autoAllocateDepthBuffer===!1&&(w.__useRenderToTexture=!1),Re.get(o.texture).__webglTexture=g,Re.get(o.depthTexture).__webglTexture=w.__autoAllocateDepthBuffer?void 0:I,w.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,g){const I=Re.get(o);I.__webglFramebuffer=g,I.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(o,g=0,I=0){j=o,Y=g,H=I;let w=null,U=!1,oe=!1;if(o){const se=Re.get(o);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(M.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(o.viewport),xe.copy(o.scissor),He=o.scissorTest,ae.viewport(Me),ae.scissor(xe),ae.setScissorTest(He),K=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(o);else if(se.__hasExternalTextures)Pe.rebindTextures(o,Re.get(o.texture).__webglTexture,Re.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ce=o.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(o.width!==Ce.image.width||o.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(o)}}const ue=o.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(Te[g])?w=Te[g][I]:w=Te[g],U=!0):o.samples>0&&Pe.useMultisampledRTT(o)===!1?w=Re.get(o).__webglMultisampledFramebuffer:Array.isArray(Te)?w=Te[I]:w=Te,Me.copy(o.viewport),xe.copy(o.scissor),He=o.scissorTest}else Me.copy(Le).multiplyScalar(he).round(),xe.copy(Ke).multiplyScalar(he).round(),He=Ze;if(I!==0&&(w=D),ae.bindFramebuffer(M.FRAMEBUFFER,w)&&ae.drawBuffers(o,w),ae.viewport(Me),ae.scissor(xe),ae.setScissorTest(He),U){const se=Re.get(o.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+g,se.__webglTexture,I)}else if(oe){const se=g;for(let ue=0;ue<o.textures.length;ue++){const Te=Re.get(o.textures[ue]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+ue,Te.__webglTexture,I,se)}}else if(o!==null&&I!==0){const se=Re.get(o.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,se.__webglTexture,I)}K=-1};function ri(o){const g=Re.get(o);return(g.__readFormat!==o.format||g.__readType!==o.type)&&(g.__readFormat=o.format,g.__readType=o.type,g.__formatReadable=Je.textureFormatReadable(o.format),g.__typeReadable=Je.textureTypeReadable(o.type)),g}this.readRenderTargetPixels=function(o,g,I,w,U,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue){const Te=ae.getBoundFramebuffer(M.READ_FRAMEBUFFER);ae.bindFramebuffer(M.READ_FRAMEBUFFER,ue);try{const Ce=o.textures[se],Fe=Ce.format,Se=Ce.type;o.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+se);const Ne=ri(Ce);if(Ne.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=o.width-w&&I>=0&&I<=o.height-U&&M.readPixels(g,I,w,U,ee.convert(Fe),ee.convert(Se),oe)}finally{ae.bindFramebuffer(M.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(o,g,I,w,U,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue)if(g>=0&&g<=o.width-w&&I>=0&&I<=o.height-U){const Te=ae.getBoundFramebuffer(M.READ_FRAMEBUFFER);ae.bindFramebuffer(M.READ_FRAMEBUFFER,ue);const Ce=o.textures[se],Fe=Ce.format,Se=Ce.type;o.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+se);const Ne=ri(Ce);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,nt),M.bufferData(M.PIXEL_PACK_BUFFER,oe.byteLength,M.STREAM_READ),M.readPixels(g,I,w,U,ee.convert(Fe),ee.convert(Se),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(M.READ_FRAMEBUFFER,Te);const ze=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await ur(M,ze,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,nt),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,oe),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(nt),M.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,g=null,I=0){const w=Math.pow(2,-I),U=Math.floor(o.image.width*w),oe=Math.floor(o.image.height*w),_e=g!==null?g.x:0,se=g!==null?g.y:0;Pe.setTexture2D(o,0),ae.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,I,0,0,_e,se,U,oe),ae.unbindTexture()},this.copyTextureToTexture=function(o,g,I=null,w=null,U=0,oe=0){let _e,se,ue,Te,Ce,Fe,Se,Ne,nt;const ze=o.isCompressedTexture?o.mipmaps[oe]:o.image;if(I!==null)_e=I.max.x-I.min.x,se=I.max.y-I.min.y,ue=I.isBox3?I.max.z-I.min.z:1,Te=I.min.x,Ce=I.min.y,Fe=I.isBox3?I.min.z:0;else{const Be=Math.pow(2,-U);_e=Math.floor(o.width*Be),se=Math.floor(o.height*Be),o.isDataArrayTexture?ue=ze.depth:o.isData3DTexture?ue=Math.floor(ze.depth*Be):ue=1,Te=0,Ce=0,Fe=0}w!==null?(Se=w.x,Ne=w.y,nt=w.z):(Se=0,Ne=0,nt=0);const ke=ee.convert(g.format),dt=ee.convert(g.type);let ge;g.isData3DTexture?(Pe.setTexture3D(g,0),ge=M.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Pe.setTexture2DArray(g,0),ge=M.TEXTURE_2D_ARRAY):(Pe.setTexture2D(g,0),ge=M.TEXTURE_2D),ae.activeTexture(M.TEXTURE0),ae.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,g.flipY),ae.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),ae.pixelStorei(M.UNPACK_ALIGNMENT,g.unpackAlignment);const pt=ae.getParameter(M.UNPACK_ROW_LENGTH),Ge=ae.getParameter(M.UNPACK_IMAGE_HEIGHT),Xt=ae.getParameter(M.UNPACK_SKIP_PIXELS),ut=ae.getParameter(M.UNPACK_SKIP_ROWS),mn=ae.getParameter(M.UNPACK_SKIP_IMAGES);ae.pixelStorei(M.UNPACK_ROW_LENGTH,ze.width),ae.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ze.height),ae.pixelStorei(M.UNPACK_SKIP_PIXELS,Te),ae.pixelStorei(M.UNPACK_SKIP_ROWS,Ce),ae.pixelStorei(M.UNPACK_SKIP_IMAGES,Fe);const Vt=o.isDataArrayTexture||o.isData3DTexture,qt=g.isDataArrayTexture||g.isData3DTexture;if(o.isDepthTexture){const Be=Re.get(o),lt=Re.get(g),Ct=Re.get(Be.__renderTarget),Ye=Re.get(lt.__renderTarget);ae.bindFramebuffer(M.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let rt=0;rt<ue;rt++)Vt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Re.get(o).__webglTexture,U,Fe+rt),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Re.get(g).__webglTexture,oe,nt+rt)),M.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,M.DEPTH_BUFFER_BIT,M.NEAREST);ae.bindFramebuffer(M.READ_FRAMEBUFFER,null),ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(U!==0||o.isRenderTargetTexture||Re.has(o)){const Be=Re.get(o),lt=Re.get(g);ae.bindFramebuffer(M.READ_FRAMEBUFFER,W),ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,J);for(let Ct=0;Ct<ue;Ct++)Vt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Be.__webglTexture,U,Fe+Ct):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Be.__webglTexture,U),qt?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,lt.__webglTexture,oe,nt+Ct):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,lt.__webglTexture,oe),U!==0?M.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,M.COLOR_BUFFER_BIT,M.NEAREST):qt?M.copyTexSubImage3D(ge,oe,Se,Ne,nt+Ct,Te,Ce,_e,se):M.copyTexSubImage2D(ge,oe,Se,Ne,Te,Ce,_e,se);ae.bindFramebuffer(M.READ_FRAMEBUFFER,null),ae.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else qt?o.isDataTexture||o.isData3DTexture?M.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,ke,dt,ze.data):g.isCompressedArrayTexture?M.compressedTexSubImage3D(ge,oe,Se,Ne,nt,ze.width,ze.height,ue,ke,ze.data):M.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,ke,dt,ze):o.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,oe,Se,Ne,_e,se,ke,dt,ze.data):o.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,oe,Se,Ne,ze.width,ze.height,ke,ze.data):M.texSubImage2D(M.TEXTURE_2D,oe,Se,Ne,_e,se,ke,dt,ze);ae.pixelStorei(M.UNPACK_ROW_LENGTH,pt),ae.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ge),ae.pixelStorei(M.UNPACK_SKIP_PIXELS,Xt),ae.pixelStorei(M.UNPACK_SKIP_ROWS,ut),ae.pixelStorei(M.UNPACK_SKIP_IMAGES,mn),oe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&M.generateMipmap(ge),ae.unbindTexture()},this.initRenderTarget=function(o){Re.get(o).__webglFramebuffer===void 0&&Pe.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Pe.setTextureCube(o,0):o.isData3DTexture?Pe.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Pe.setTexture2DArray(o,0):Pe.setTexture2D(o,0),ae.unbindTexture()},this.resetState=function(){Y=0,H=0,j=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}const Cd=`// Analytic studio lighting. All directions are evaluated in view space, so
// the reflected strips follow the actual normals of the curved surfaces.
uniform sampler2D uLabel;
uniform vec3 uColor;
uniform int uFinish;
varying vec3 vPosition;
varying vec3 vNormalView;
varying vec3 vLocal;
varying vec2 vUV;

float boxLight(vec3 ray, vec3 axis, vec2 extent, float softness) {
  vec3 center = normalize(axis);
  float face = dot(ray, center);
  vec3 right = normalize(cross(center, vec3(0., 1., 0.)));
  vec3 up = cross(right, center);
  vec2 p = abs(vec2(dot(ray, right), dot(ray, up))) / max(.001, face);
  vec2 profile = 1. - smoothstep(extent - softness, extent + softness, p);
  return profile.x * profile.y * step(.0, face);
}

vec3 lights(vec3 r, float blur) {
  float broad = boxLight(r, vec3(-.9, -.12, .43), vec2(.34, 1.03), .035 + blur);
  float strip = boxLight(r, vec3(.87, .04, .33), vec2(.075, .94), .018 + blur);
  float key = boxLight(r, vec3(-.45, .90, -.68), vec2(.69, .125), .026 + blur);
  float rim = boxLight(r, vec3(.79, .32, -.74), vec2(.23, 1.2), .065 + blur);
  float top = boxLight(r, vec3(.26, .89, .22), vec2(.78, .3), .034 + blur);
  vec3 highlights = vec3(1., .94, .94) * (broad * 1.4 + key * 1.85 + strip * 1.7)
                  + vec3(.95, .96, 1.) * (rim + top);
  float halo = .22 * pow(max(0., dot(r, normalize(vec3(-.58,.85,.66)))), 4.);
  return highlights + halo;
}

void main() {
  vec3 n = normalize(vNormalView);
  vec3 eye = normalize(vec3(-vPosition.xy * .037, 1.));
  vec3 ray = normalize(reflect(-eye, n) + .088 * vec3(vPosition.xy, 0.));
  float facing = max(0., dot(n,eye));
  float fresnel = pow(1. - facing, 3.);
  vec3 key = normalize(vec3(-.56, .84, .64));
  float soft = .5 + .5 * dot(n, key);
  float fill = .5 + .5 * dot(n, normalize(vec3(.94, -.05, .2)));
  float diffuse = .23 + soft * soft * 1.07 + fill * .16;
  vec3 light = lights(ray, .0);
  vec3 color;
  if (uFinish == 1) {
    // Polished metallic trim, two large flags and reflected blush floor.
    float horizon = smoothstep(-.05, .06, ray.y + .08 * ray.x);
    vec3 studio = mix(vec3(.63,.39,.39), vec3(.08,.069,.086), horizon);
    studio *= .3 + .72 * (.5 + .5 * sin(ray.x * 11. + 2.3));
    studio += .44 * pow(abs(ray.y), 4.) + .42 * lights(ray, .28);
    color = (studio + .88 * light) * vec3(1., .94, .92) + fresnel * .16;
  } else if (uFinish == 2) {
    vec2 printUV = (vUV - .5) * vec2(2.57, 2.62) + .5;
    vec3 printColor = texture2D(uLabel, printUV).rgb;
    float rolloff = 1. - .31 * pow(1. - facing, 1.35);
    float edge = 1. - .12 * smoothstep(.47, .5, abs(printUV.y - .5));
    color = printColor * diffuse * rolloff * edge
      + (.024 + .035 * fresnel) * lights(ray, .32);
  } else if (uFinish == 3) {
    float r = length(vLocal.xz) / 1.133;
    float occlusion = 1. - .56 * smoothstep(.81, 1., r);
    float lobe = pow(max(0., dot(ray, normalize(vec3(.19, .82, -.44)))), 29.);
    // Narrow reflected strips make the polish readable even for pale shades.
    float softbox = boxLight(ray, vec3(-.39, .87, -.69), vec2(.56, .055), .026);
    float kicker = boxLight(ray, vec3(.56, .98, -.12), vec2(.16, .026), .023);
    float bright = smoothstep(.44, .9, dot(uColor, vec3(.24, .69, .07)));
    float exposure = mix(.79, .59, bright) + mix(.7, .15, bright) * lobe;
    color = uColor * diffuse * exposure * occlusion;
    color += (.014 * light + .012 * lights(ray, .31) + .034 * lobe
      + softbox * .77 + kicker * .59) * occlusion;
  } else if (uFinish == 5) {
    color = .09 * uColor + .016 + .027 * light;
  } else {
    bool cap = uFinish == 4;
    float side = .5 + .5 * sin(1.3 + n.x * 5.);
    float glass = sin(.54 + vLocal.y * 19.) * .16 + .94;
    float pigment = cap ? (.46 + .40 * side) : glass * (.48 + .50 * side);
    float edge = cap ? 1. : 1. - .48 * smoothstep(1.15, 1.21, length(vLocal.xz)) * step(.302, vLocal.y);
    color = uColor * diffuse * pigment * edge;
    color += (.024 + .035 * fresnel) * lights(ray, .31);
    color += (cap ? .215 : .265) * light * (.5 + .5 * side);
    color += vec3(.98,.64,.59) * fresnel * .18;
    if (cap && vLocal.y > .34) {
      float gradient = .5 + .5 * sin(ray.x * 6. + vPosition.x * 1.8);
      color *= mix(.64, 1., gradient);
    }
  }
  gl_FragColor = vec4(color, 1.);
  #include <colorspace_fragment>
}
`,Ld=`
  varying vec2 vUV;
  varying vec3 vNormalView;
  varying vec3 vPosition;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vPosition = (modelViewMatrix * vec4(position, 1.)).xyz;
    vNormalView = normalMatrix * normal;
    vUV = uv;
    gl_Position = projectionMatrix * vec4(vPosition, 1.);
  }`,ir=Math.PI*2;function Pd(e){return new Co(e.map(([n,t])=>new ht(n,t)),160,-Math.PI)}function wd(){const e=[];for(let n=0;n<=160;n++){const t=n/160,i=2.15*ir*t,l=1.214-.048*Math.pow(2*t-1,24);e.push(new We(-Math.sin(i)*l,.367+t*.218,-Math.cos(i)*l))}return new Ao(new bo(e),220,.036,12,!1)}function Dd(){const t=[0,.6,0],i=[],l=(f,v)=>f===0?0:1+(f-1)*152+v%152;for(let f=1;f<=64;f++){const v=f/64;for(let x=0;x<152;x++){const A=x*ir/152,y=v*Math.sin(A),N=v*Math.cos(A),_=Math.sin(A*2+v*9+.32),T=.54+.06*Math.exp(-v*v*24)+.033*_*Math.sin(Math.PI*v)+.043*Math.pow(v,18);t.push(y*1.133,T,N*1.133),i.push(l(f-1,x),l(f,x),l(f,x+1)),f>1&&i.push(l(f-1,x),l(f,x+1),l(f-1,x+1))}}const s=new qn;return s.setAttribute("position",new Hn(t,3)),s.setIndex(i),s.computeVertexNormals(),s}function Ud(e,n){const t=new Yi,i=new Yi;function l(_){return new Kt({vertexShader:Ld,fragmentShader:Cd,uniforms:{uColor:{value:n},uFinish:{value:_},uLabel:{value:e}}})}const s=l(0),f=l(1),v=l(2),x=l(3),A=l(4),y=l(5);function N(_,T,R){_.add(new yt(Pd(T),R))}return N(t,[[0,-.81],[1.01,-.81],[1.14,-.86],[1.248,-.875],[1.305,-.86],[1.351,-.823],[1.375,-.78],[1.38,-.746],[1.38,-.69],[1.38,.135],[1.38,.174],[1.372,.228],[1.352,.258],[1.32,.282],[1.275,.296],[1.217,.303],[1.205,.32],[1.205,.585],[1.202,.624],[1.189,.646],[1.164,.655],[1.14,.646],[1.129,.624],[1.128,.56],[1.128,-.57],[1.1,-.613],[0,-.613]],s),N(t,[[1.38,-.681],[1.384,-.678],[1.384,.136],[1.38,.14]],v),N(t,[[1.379,-.727],[1.383,-.722],[1.383,-.704],[1.379,-.7]],f),N(t,[[1.378,.156],[1.383,.161],[1.383,.18],[1.377,.185]],f),t.add(new yt(wd(),s)),t.add(new yt(Dd(),x)),N(i,[[1.29,-.352],[1.343,-.352],[1.371,-.333],[1.388,-.297],[1.39,-.265],[1.391,-.22],[1.391,.215],[1.389,.251],[1.382,.275],[1.364,.311],[1.327,.338],[1.28,.349],[1.21,.353],[.95,.355],[0,.355]],A),N(i,[[1.375,-.34],[1.389,-.32],[1.397,-.3],[1.397,-.239],[1.392,-.226],[1.385,-.223]],f),N(i,[[0,.207],[1.238,.207],[1.266,.184],[1.266,-.319],[1.275,-.346],[1.301,-.352]],y),N(i,[[1.165,.353],[1.16,.364],[1.136,.364],[1.131,.353]],f),{body:t,lid:i}}async function Fd(e,n,t){const i=e.parentElement,l=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!l)throw new Error("В этом браузере нет WebGL 2");const s=new za(t);s.colorSpace=_a,s.needsUpdate=!0;const f=new bd({canvas:e,context:l,antialias:!0,alpha:!0});f.setClearColor(0,0),f.debug.onShaderError=(b,S,O,z)=>{throw new Error([b.getProgramInfoLog(S),b.getShaderInfoLog(O),b.getShaderInfoLog(z)].join(" "))},s.anisotropy=Math.min(f.capabilities.getMaxAnisotropy(),4);const v=new xa(-2.5,2.5,2.5,-2.5,.1,50);v.position.z=9;const x=new Lo,A=new qe(n),{body:y,lid:N}=Ud(s,A);x.add(y,N);const _={opening:1,yaw:0,tilt:0,roll:0,spin:0};let T=!1,R=!1,B=0;function d(b,S,O,z,D){const W=Math.sin(D*1.08)*.043,J=Math.sin(D*.81)*.03,Y=b**1.6;y.position.set(-.23*Y,-.14-.59*b+W,0),y.rotation.set(.28+b*.21+O+J,S,-.055-.14*b+z+J,"ZXY"),N.rotation.copy(y.rotation),N.position.set(0,.665+b*1.55,0).applyEuler(y.rotation).add(y.position),N.position.x+=.32*Y,N.position.y+=Y*(.32-W*1.6),N.position.z-=Y*1.23,N.rotation.x-=Y*.23,N.rotation.z+=Y*(.42-J),N.rotation.y-=b*4.7,f.render(x,v)}function c(){if(R||document.hidden)return;const b=Ft.matches?0:wt.ticker.time;d(_.opening,_.yaw+_.spin,_.tilt,_.roll,b)}function E(b,S,O){const z=Math.min(b/4.46,S/5.18);v.left=-b/(2*z),v.right=-v.left,v.bottom=-S/(2*z),v.top=-v.bottom,v.updateProjectionMatrix(),f.setSize(Math.round(b*O),Math.round(S*O),!1)}function F(){const{clientWidth:b,clientHeight:S}=i;!b||!S||(E(b,S,Math.min(Math.max(window.devicePixelRatio||1,1.3),2,Math.sqrt(146e4/(b*S)))),c())}function C(){T&&!document.querySelector("dialog[open]")&&c()}function L(){wt.ticker.remove(C),T&&!R&&!document.hidden&&!Ft.matches&&wt.ticker.add(C),T&&c()}const m=new IntersectionObserver(([b])=>{T=b.isIntersecting,L()});await f.compileAsync(x,v),F(),i.dataset.status="ready",m.observe(i),new ResizeObserver(F).observe(i),document.addEventListener("visibilitychange",L),Ft.addEventListener("change",L),e.addEventListener("webglcontextlost",b=>{b.preventDefault(),R=!0,i.dataset.status="unavailable",L()}),e.addEventListener("webglcontextrestored",()=>{R=!1,F(),i.dataset.status="ready",L()}),wt.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>(wt.fromTo(_,{opening:0},{opening:1,ease:"power1.inOut",scrollTrigger:{trigger:".palette",start:"top 96%",end:"top 24%",scrub:.43}}),()=>{_.opening=1,c()}));let a=null;function p(b){B=Math.max(-180,Math.min(180,b)),e.setAttribute("aria-valuenow",String(Math.round(B))),e.setAttribute("aria-valuetext",Math.round(B)+"°"),wt.to(_,{yaw:B*Math.PI/180,duration:Ft.matches?0:.18,ease:"power2.out",overwrite:"auto",onUpdate:Ft.matches?c:void 0})}return e.setAttribute("role","slider"),e.setAttribute("aria-label","Поворот баночки Malina"),e.setAttribute("aria-valuemin","-180"),e.setAttribute("aria-valuemax","180"),e.setAttribute("aria-valuenow","0"),e.tabIndex=0,e.addEventListener("keydown",b=>{const S={ArrowLeft:B-15,ArrowRight:B+15,ArrowDown:B-15,ArrowUp:B+15,Home:-180,End:180,Escape:0,Enter:0};Object.hasOwn(S,b.key)&&(b.preventDefault(),p(S[b.key]))}),e.addEventListener("pointerdown",b=>{!b.isPrimary||b.button!==0||(a={id:b.pointerId,x:b.clientX,angle:B},e.setPointerCapture(b.pointerId))}),e.addEventListener("pointermove",b=>{a?.id===b.pointerId?p(a.angle+(b.clientX-a.x)/e.clientWidth*360):b.pointerType==="mouse"&&!Ft.matches&&wt.to(_,{tilt:(.5-b.offsetY/e.clientHeight)*.17,roll:(b.offsetX/e.clientWidth-.5)*.1,ease:"power2.out",duration:.6,overwrite:"auto"})}),e.addEventListener("lostpointercapture",()=>{a=null}),e.addEventListener("pointerleave",()=>{wt.to(_,{tilt:0,roll:0,duration:.6,ease:"power2.out",overwrite:"auto"})}),e.addEventListener("dblclick",()=>p(0)),{setColor(b){const{r:S,g:O,b:z}=new qe(b);wt.to(A,{r:S,g:O,b:z,duration:Ft.matches?0:.55,ease:"power2.inOut",overwrite:!0,onUpdate:Ft.matches?c:void 0}),p(0),Ft.matches||wt.fromTo(_,{spin:-.38},{spin:0,duration:.85,ease:"back.out(1.6)",overwrite:"auto"})},stamp(b,S){if(R)return!1;const O=A.clone();try{return A.set(S),E(1e3,1e3,1),d(1,0,0,0,0),b.drawImage(e,100,100,1e3,1e3),!0}finally{A.copy(O),F()}}}}export{Fd as createModel};
