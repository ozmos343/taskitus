// Barback editor text model <-> DOM serialization.
//
// The invariant this module exists to keep: serialize(render(text))
// === text, for any text — including leading, middle, and trailing
// blank lines. What you save is what you get back, stable across
// repeated render/save/reload cycles.
//
// innerText cannot provide that invariant. The editor renders one
// .eline div per line, and an empty line's div holds a placeholder
// <br> so the line has height. innerText reads that div back as TWO
// newlines (the block boundary plus the br), so every render or save
// round-trip turned each blank line into two: a 3-line piece with a
// trailing blank line showed 5 lines after the lexicon-load render,
// typing saved the inflated body, and the next reload showed 12.
// (Nov 25, 2026: "9 lines on first open after reload, 3 on
// reopening" — reopening reset from the stored body, hiding the
// inflation until the next save made it permanent.)
//
// So serialization walks the DOM explicitly instead: one block
// element is one line, its text nodes are the line's content, and a
// <br> inside a line is the empty-line placeholder and contributes
// nothing. A <br> outside any line (browser-inserted between blocks)
// is a line break. Raw text nodes may contain \n (the pad briefly
// holds plain text before a render) and split into lines.
//
// Loaded as a plain script in the browser (window.EditorText) and
// require()-able in node for the test suite, which drives it with
// fake node trees shaped like the real DOM.
(function (root) {
  'use strict';

  function isBlock(node) {
    return node.nodeType === 1 && /^(DIV|P|LI)$/.test(node.tagName || '');
  }

  /**
   * Serialize the editor pad's DOM to the piece text model.
   * @param {Node} rootEl the contenteditable pad element
   * @returns {string} lines joined with \n; '' for an empty pad
   */
  function serialize(rootEl) {
    var lines = [''];
    var started = false;

    function appendText(t) {
      if (!t) return;
      var parts = String(t).split('\n');
      lines[lines.length - 1] += parts[0];
      for (var i = 1; i < parts.length; i++) lines.push(parts[i]);
      started = true;
    }

    function walk(node, inBlock) {
      if (node.nodeType === 3) { appendText(node.nodeValue); return; }
      if (node.nodeType !== 1) return;
      if (node.tagName === 'BR') {
        // Inside a line: the empty-line placeholder, contributes
        // nothing. Outside: a browser-inserted break between blocks
        // — unless nothing precedes it, in which case it is the
        // placeholder a browser leaves in an emptied pad.
        if (!inBlock && started) lines.push('');
        return;
      }
      if (isBlock(node)) {
        // Each block after the first content starts a new line. The
        // first block fills the initial line, so a leading empty
        // line survives as lines[0] === ''.
        if (started) lines.push('');
        started = true;
        for (var i = 0; i < node.childNodes.length; i++) walk(node.childNodes[i], true);
        return;
      }
      // Inline element (highlight span/mark): transparent.
      for (var j = 0; j < node.childNodes.length; j++) walk(node.childNodes[j], inBlock);
    }

    for (var k = 0; k < rootEl.childNodes.length; k++) walk(rootEl.childNodes[k], false);
    return lines.join('\n');
  }

  /**
   * Map a caret offset in the text model to a (line, column) pair,
   * for placing the caret in the rendered line divs. Counting the
   * caret the same way it is restored is what keeps Enter from
   * snapping the caret to a line start (Range.toString() does not
   * count line boundaries).
   * @param {string} text piece text
   * @param {number} offset caret offset, clamped to the text
   * @returns {{line: number, col: number}} zero-based line and column
   */
  function offsetToLineCol(text, offset) {
    offset = Math.max(0, Math.min(offset, text.length));
    var upto = text.slice(0, offset);
    var line = upto.split('\n').length - 1;
    var col = offset - (upto.lastIndexOf('\n') + 1);
    return { line: line, col: col };
  }

  var api = { serialize: serialize, offsetToLineCol: offsetToLineCol };
  root.EditorText = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
