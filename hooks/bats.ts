import type { Mood } from '../types'

// The four drawings from the brief, unchanged.
export const BATS: Record<Mood, string> = {
  idle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" role="img" aria-label="A small grumpy cartoon bat with a safety pin in one ear" stroke-linejoin="round" stroke-linecap="round">
<g fill="#0E0C0F" stroke="#EFE6D6" stroke-width="3">
<path d="M80 130 C62 112 40 110 22 118 C32 130 32 142 28 156 Q44 148 54 162 Q66 152 84 158 Z M200 130 C218 112 240 110 258 118 C248 130 248 142 252 156 Q236 148 226 162 Q214 152 196 158 Z"></path>
<path d="M86 100 C62 70 58 36 72 26 C92 26 112 50 120 78 Z M194 100 C218 70 222 36 208 26 C188 26 168 50 160 78 Z"></path>
<path d="M88 84 C76 66 72 48 76 40 C88 44 100 60 106 76 Z M192 84 C204 66 208 48 204 40 C192 44 180 60 174 76 Z" fill="#7B6189" stroke="none"></path>
<ellipse cx="122" cy="188" rx="9" ry="6"></ellipse><ellipse cx="158" cy="188" rx="9" ry="6"></ellipse>
<path d="M74 128 C74 88 104 72 140 72 C176 72 206 88 206 128 C206 168 178 186 140 186 C102 186 74 168 74 128 Z"></path>
<path d="M128 74 Q130 60 122 54 Q136 56 139 64 Q144 52 154 50 Q148 62 152 74"></path>
</g>
<g fill="none" stroke="#EFE6D6" stroke-width="2.5" transform="translate(20 0)"><path d="M176 52 L204 62 M176 52 Q172 44 180 44 L206 54"></path><circle cx="207" cy="59" r="5"></circle></g>
<g fill="#8A2A45"><ellipse cx="97" cy="152" rx="9" ry="5"></ellipse><ellipse cx="183" cy="152" rx="9" ry="5"></ellipse></g>
<g fill="#EFE6D6"><circle cx="113" cy="120" r="22"></circle><circle cx="167" cy="120" r="22"></circle></g>
<g fill="#C8102E"><circle cx="113" cy="125" r="14"></circle><circle cx="167" cy="125" r="14"></circle></g>
<g fill="#0E0C0F"><circle cx="113" cy="125" r="9"></circle><circle cx="167" cy="125" r="9"></circle></g>
<g fill="#FFFFFF"><circle cx="109" cy="122" r="3.5"></circle><circle cx="163" cy="122" r="3.5"></circle></g>
<path d="M88 107 L138 114 L138 96 L90 96 Z M192 107 L142 114 L142 96 L190 96 Z" fill="#0E0C0F"></path>
<path d="M89 107 L136 114 M191 107 L144 114" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M130 156 Q140 149 150 156" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M142 152 L148 154 L144 161 Z" fill="#EFE6D6"></path>
</svg>`,
  working: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" role="img" aria-label="A small grumpy cartoon bat with a safety pin in one ear" stroke-linejoin="round" stroke-linecap="round">
<g fill="#0E0C0F" stroke="#EFE6D6" stroke-width="3">
<path d="M80 130 C62 112 40 110 22 118 C32 130 32 142 28 156 Q44 148 54 162 Q66 152 84 158 Z M200 130 C218 112 240 110 258 118 C248 130 248 142 252 156 Q236 148 226 162 Q214 152 196 158 Z"></path>
<path d="M86 100 C62 70 58 36 72 26 C92 26 112 50 120 78 Z M194 100 C218 70 222 36 208 26 C188 26 168 50 160 78 Z"></path>
<path d="M88 84 C76 66 72 48 76 40 C88 44 100 60 106 76 Z M192 84 C204 66 208 48 204 40 C192 44 180 60 174 76 Z" fill="#7B6189" stroke="none"></path>
<ellipse cx="122" cy="188" rx="9" ry="6"></ellipse><ellipse cx="158" cy="188" rx="9" ry="6"></ellipse>
<path d="M74 128 C74 88 104 72 140 72 C176 72 206 88 206 128 C206 168 178 186 140 186 C102 186 74 168 74 128 Z"></path>
<path d="M128 74 Q130 60 122 54 Q136 56 139 64 Q144 52 154 50 Q148 62 152 74"></path>
</g>
<g fill="none" stroke="#EFE6D6" stroke-width="2.5" transform="translate(20 0)"><path d="M176 52 L204 62 M176 52 Q172 44 180 44 L206 54"></path><circle cx="207" cy="59" r="5"></circle></g>
<g fill="#8A2A45"><ellipse cx="97" cy="152" rx="9" ry="5"></ellipse><ellipse cx="183" cy="152" rx="9" ry="5"></ellipse></g>
<g fill="#EFE6D6"><circle cx="113" cy="120" r="22"></circle><circle cx="167" cy="120" r="22"></circle></g>
<g fill="#C8102E"><circle cx="107" cy="124" r="14"></circle><circle cx="161" cy="124" r="14"></circle></g>
<g fill="#0E0C0F"><circle cx="107" cy="124" r="9"></circle><circle cx="161" cy="124" r="9"></circle></g>
<g fill="#FFFFFF"><circle cx="103" cy="121" r="3.5"></circle><circle cx="157" cy="121" r="3.5"></circle></g>
<path d="M88 112 L138 112 L138 96 L90 96 Z M192 106 L142 112 L142 96 L190 96 Z" fill="#0E0C0F"></path>
<path d="M90 112 L136 112 M191 106 L144 112" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M131 154 L149 152" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M141 153 L147 152 L145 160 Z" fill="#EFE6D6"></path>
</svg>`,
  done: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" role="img" aria-label="A small grumpy cartoon bat with a safety pin in one ear" stroke-linejoin="round" stroke-linecap="round">
<g fill="#0E0C0F" stroke="#EFE6D6" stroke-width="3">
<path d="M80 130 C62 112 40 110 22 118 C32 130 32 142 28 156 Q44 148 54 162 Q66 152 84 158 Z M200 130 C218 112 240 110 258 118 C248 130 248 142 252 156 Q236 148 226 162 Q214 152 196 158 Z"></path>
<path d="M86 100 C62 70 58 36 72 26 C92 26 112 50 120 78 Z M194 100 C218 70 222 36 208 26 C188 26 168 50 160 78 Z"></path>
<path d="M88 84 C76 66 72 48 76 40 C88 44 100 60 106 76 Z M192 84 C204 66 208 48 204 40 C192 44 180 60 174 76 Z" fill="#7B6189" stroke="none"></path>
<ellipse cx="122" cy="188" rx="9" ry="6"></ellipse><ellipse cx="158" cy="188" rx="9" ry="6"></ellipse>
<path d="M74 128 C74 88 104 72 140 72 C176 72 206 88 206 128 C206 168 178 186 140 186 C102 186 74 168 74 128 Z"></path>
<path d="M128 74 Q130 60 122 54 Q136 56 139 64 Q144 52 154 50 Q148 62 152 74"></path>
</g>
<g fill="none" stroke="#EFE6D6" stroke-width="2.5" transform="translate(20 0)"><path d="M176 52 L204 62 M176 52 Q172 44 180 44 L206 54"></path><circle cx="207" cy="59" r="5"></circle></g>
<g fill="#8A2A45"><ellipse cx="97" cy="152" rx="9" ry="5"></ellipse><ellipse cx="183" cy="152" rx="9" ry="5"></ellipse></g>
<g fill="#EFE6D6"><circle cx="113" cy="120" r="22"></circle><circle cx="167" cy="120" r="22"></circle></g>
<g fill="#C8102E"><circle cx="113" cy="120" r="16"></circle><circle cx="167" cy="120" r="16"></circle></g>
<g fill="#0E0C0F"><circle cx="113" cy="120" r="11"></circle><circle cx="167" cy="120" r="11"></circle></g>
<g fill="#FFFFFF"><circle cx="109" cy="117" r="3.5"></circle><circle cx="163" cy="117" r="3.5"></circle></g>
<path d="M0 0" fill="#0E0C0F"></path>
<path d="M96 92 L122 95 M184 92 L158 95" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M127 150 Q140 163 153 150" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M142 156 L149 153 L147 162 Z" fill="#EFE6D6"></path>
</svg>`,
  error: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" role="img" aria-label="A small grumpy cartoon bat with a safety pin in one ear" stroke-linejoin="round" stroke-linecap="round">
<g fill="#0E0C0F" stroke="#EFE6D6" stroke-width="3">
<path d="M80 130 C62 112 40 110 22 118 C32 130 32 142 28 156 Q44 148 54 162 Q66 152 84 158 Z M200 130 C218 112 240 110 258 118 C248 130 248 142 252 156 Q236 148 226 162 Q214 152 196 158 Z"></path>
<path d="M86 100 C62 70 58 36 72 26 C92 26 112 50 120 78 Z M194 100 C218 70 222 36 208 26 C188 26 168 50 160 78 Z"></path>
<path d="M88 84 C76 66 72 48 76 40 C88 44 100 60 106 76 Z M192 84 C204 66 208 48 204 40 C192 44 180 60 174 76 Z" fill="#7B6189" stroke="none"></path>
<ellipse cx="122" cy="188" rx="9" ry="6"></ellipse><ellipse cx="158" cy="188" rx="9" ry="6"></ellipse>
<path d="M74 128 C74 88 104 72 140 72 C176 72 206 88 206 128 C206 168 178 186 140 186 C102 186 74 168 74 128 Z"></path>
<path d="M128 74 Q130 60 122 54 Q136 56 139 64 Q144 52 154 50 Q148 62 152 74"></path>
</g>
<g fill="none" stroke="#EFE6D6" stroke-width="2.5" transform="translate(20 0)"><path d="M176 52 L204 62 M176 52 Q172 44 180 44 L206 54"></path><circle cx="207" cy="59" r="5"></circle></g>
<g fill="#8A2A45"><ellipse cx="97" cy="152" rx="9" ry="5"></ellipse><ellipse cx="183" cy="152" rx="9" ry="5"></ellipse></g>
<g fill="#EFE6D6"><circle cx="113" cy="120" r="22"></circle><circle cx="167" cy="120" r="22"></circle></g>
<g fill="#C8102E"><circle cx="113" cy="120" r="8"></circle><circle cx="167" cy="120" r="8"></circle></g>
<g fill="#0E0C0F"><circle cx="113" cy="120" r="4"></circle><circle cx="167" cy="120" r="4"></circle></g>
<g fill="#FFFFFF"><circle cx="109" cy="117" r="3.5"></circle><circle cx="163" cy="117" r="3.5"></circle></g>
<path d="M0 0" fill="#0E0C0F"></path>
<path d="M100 93 Q112 85 125 90 M180 93 Q168 85 155 90" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M132 157 Q140 146 148 157 Q140 166 132 157 Z" fill="none" stroke="#EFE6D6" stroke-width="3"></path>
<path d="M139 152 L145 154 L141 159 Z" fill="#EFE6D6"></path>
</svg>`,
}
