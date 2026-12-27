// Analytic studio lighting. All directions are evaluated in view space, so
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
