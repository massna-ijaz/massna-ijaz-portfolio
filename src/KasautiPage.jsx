import { useRef } from 'react';
import Flow from './components/Flow.jsx';
import Nav from './components/Nav.jsx';
import Rich from './components/Rich.jsx';
import Touchstone from './components/Touchstone.jsx';
import { kasauti, person, projects } from './data/content.js';
import { useCopy, useNight } from './hooks.js';

const library = projects.list.find((p) => p.page), { accuracy, author, code, how, limits } = kasauti;
const Text = ({ of }) => of.map((p) => <p key={p}><Rich>{p}</Rich></p>);

// کسوٹی in Nastaliq, drawn from Noto Nastaliq Urdu.
const Word = () => (
  <svg className="urdu" viewBox="0 0 640 575" role="img" aria-label="Kasauti in Urdu"><path id="kasauti" d="M65 575Q44 575 29 565Q15 555 7 538Q0 521 0 501Q0 482 5 461Q9 439 19 418Q28 397 41 378L49 383Q41 395 36 406Q30 418 28 431Q25 443 25 459Q25 475 29 486Q34 496 42 503Q51 509 61 512Q70 515 80 515Q96 515 110 510Q124 506 135 498Q147 490 153 483Q159 477 159 472Q159 469 155 466Q152 463 145 462Q132 458 125 451Q118 445 118 432Q118 425 120 417Q122 409 125 402L132 382Q132 380 135 378Q137 376 140 376Q143 376 144 377Q145 378 145 380Q145 382 144 384Q143 386 143 388Q142 390 142 393Q142 397 146 400Q149 403 156 405Q162 407 167 409Q172 410 176 413Q181 418 181 435Q181 446 177 462Q173 477 165 496Q157 515 146 529Q135 544 122 554Q109 565 95 570Q81 575 65 575ZM135 233Q128 233 121 232Q113 232 108 231L108 225Q113 225 118 224Q122 223 126 222Q130 218 132 215Q134 212 135 210Q136 208 137 206Q137 203 137 201Q138 195 138 189Q138 183 139 177Q139 171 139 165Q139 162 140 159Q140 156 142 153Q143 150 145 146Q147 142 149 137L154 138Q153 142 151 150Q150 159 149 178Q149 182 148 186Q147 189 145 197L145 198Q152 189 159 186Q166 182 172 182Q178 182 180 185Q183 188 183 191Q183 198 180 205Q177 212 170 219Q167 222 164 224Q160 227 157 229Q152 231 147 232Q141 233 135 233ZM137 220Q147 218 153 215Q160 213 164 211Q168 209 170 207Q172 204 172 203Q172 200 170 199Q167 198 165 198Q160 198 154 202Q148 205 143 213Q142 214 140 216Q139 218 137 220ZM136 396Q134 396 132 394Q131 393 131 389Q131 385 133 378Q135 371 138 362Q140 353 140 343Q140 334 137 327Q134 320 128 312L148 257L150 257Q156 262 159 270Q162 279 164 288Q166 296 166 303Q166 319 162 333Q158 346 153 359Q147 372 143 386Q142 391 140 394Q138 396 136 396ZM189 504 187 497Q193 494 200 491Q207 487 213 483Q220 479 227 474Q234 470 241 465Q255 455 263 446Q272 436 273 428Q268 428 263 428Q258 429 253 429Q246 429 239 426Q232 424 227 418Q222 413 222 405Q222 400 224 394Q225 388 229 381L239 360Q246 344 261 344Q272 344 279 352Q286 360 289 373Q292 385 292 399Q292 412 288 425Q285 439 280 449Q275 460 270 468Q265 475 263 477Q259 479 250 483Q241 487 229 491Q218 496 207 499Q196 502 189 504ZM265 427Q260 427 258 423Q255 420 255 413Q255 405 258 400Q261 396 265 394Q269 392 273 392Q282 392 290 390Q297 388 304 383Q312 377 318 371Q324 365 331 356Q335 351 338 349Q340 348 343 348Q345 348 348 348Q350 349 353 350Q359 353 366 353Q375 353 381 348Q386 342 391 333L397 332Q400 336 403 338Q406 340 411 340Q420 340 425 333Q431 327 432 318L439 318Q440 320 440 321Q444 324 450 324Q456 324 458 330Q461 336 461 345Q461 359 455 366Q450 373 442 373Q438 373 435 372Q431 371 427 368Q421 379 414 383Q406 386 400 386Q393 386 384 380Q378 389 371 394Q363 400 355 400Q350 400 346 398Q342 397 336 393Q331 390 330 389Q329 388 327 388Q324 388 320 392Q317 395 311 401Q301 414 290 421Q279 427 265 427ZM442 373Q437 373 434 368Q431 363 431 352Q431 341 435 335Q438 329 442 327Q447 324 450 324Q458 324 463 320Q469 317 470 311Q471 307 472 298Q473 289 474 279Q474 268 475 260Q475 251 475 248Q476 229 476 210Q476 192 480 180Q489 154 500 135Q510 116 525 101Q533 94 544 84Q555 74 569 61Q589 44 599 35Q610 25 615 20Q620 16 622 13L636 0L640 2Q639 8 636 16Q634 24 631 32Q628 40 625 47Q621 54 619 57Q613 64 604 73Q595 82 585 91Q574 100 565 108Q556 115 549 121Q534 134 524 143Q514 152 508 159Q503 165 500 169Q497 173 496 177Q495 181 495 185Q495 191 495 197Q494 203 494 210Q493 226 491 243Q490 260 489 277Q488 285 487 294Q486 302 484 310Q482 318 480 326Q476 339 470 350Q465 360 458 367Q451 373 442 373Z" /></svg>
);

export default function KasautiPage() {
  const [night, toggle] = useNight(), command = useRef(null), [state, copy] = useCopy(command);
  return (
    <>
      <a className="skip" href="#how">Skip to how it decides</a>
      <Nav links={kasauti.sections} night={night} onToggle={toggle} />
      <main>
        <section className="hero library" id="top" aria-label="Introduction">
          <div className="intro">
            <h1>Kasauti<Word /></h1>
            <p className="lead">{kasauti.lead}</p>
            <div className="install">
              <code ref={command}>{kasauti.command}</code>
              <button type="button" className="btn main" onClick={() => copy(kasauti.command)}>{state || 'Copy'}</button>
            </div>
            <div className="btns">
              <a className="btn" href={kasauti.pypi}>See it on PyPI</a>
              <a className="btn" href={library.url}>View code</a>
            </div>
            <p className="now">{kasauti.now}</p>
          </div>
          <Touchstone />
        </section>

        <section className="part" id="how">
          <div className="open">
            <h2>{how.title}</h2>
            <Text of={how.text} />
          </div>
          <Flow stages={library.flow} name={library.name} open />
        </section>

        <section className="pub usage" id="code">
          <div className="paper">
            <h2>{code.title}</h2>
            <Text of={code.text} />
            <a className="btn" href={`${library.url}#readme`}>{code.more}</a>
          </div>
          <div className="cite">
            <pre className="bibtex">{code.example}</pre>
            <pre className="bibtex output">{code.output}</pre>
          </div>
        </section>

        <section className="part study" id="accuracy">
          <div className="text">
            <h2>{accuracy.title}</h2>
            <Text of={accuracy.text} />
          </div>
          <figure className="fig">
            <table className="bars">
              <thead><tr><th scope="col">Method</th>{accuracy.columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {accuracy.rows.map(([name, ...scores]) => (
                  <tr key={name} data-own={name === library.name}>
                    <th scope="row">{name}</th>
                    {scores.map((f1, i) => <td key={accuracy.columns[i]} style={{ '--f1': f1 }}>{f1.toFixed(1)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption><Rich>{accuracy.caption}</Rich></figcaption>
          </figure>
        </section>

        <section className="part back" id="limits">
          <h2>{limits.title}</h2>
          <div className="columns"><Text of={limits.text} /></div>
        </section>

        <section className="end alone">
          <div className="write">
            <h2>{author.title}</h2>
            <p><Rich>{author.text}</Rich></p>
            <a className="btn" href="/">{author.more}</a>
            <ul>{person.links.map((l) => <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>)}</ul>
          </div>
          <svg className="urdu" viewBox="0 0 640 575" aria-hidden="true"><use href="#kasauti" /></svg>
        </section>
      </main>
    </>
  );
}
