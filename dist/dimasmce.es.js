function ve(n) {
  this.content = n;
}
ve.prototype = {
  constructor: ve,
  find: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === n) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(n) {
    var e = this.find(n);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(n, e, t) {
    var r = t && t != n ? this.remove(t) : this, i = r.find(n), s = r.content.slice();
    return i == -1 ? s.push(t || n, e) : (s[i + 1] = e, t && (s[i] = t)), new ve(s);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new ve(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new ve([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new ve(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), s = r.find(n);
    return i.splice(s == -1 ? i.length : s, 0, e, t), new ve(i);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      n(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(n) {
    return n = ve.from(n), n.size ? new ve(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = ve.from(n), n.size ? new ve(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = ve.from(n);
    for (var t = 0; t < n.content.length; t += 2)
      e = e.remove(n.content[t]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var n = {};
    return this.forEach(function(e, t) {
      n[e] = t;
    }), n;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
ve.from = function(n) {
  if (n instanceof ve) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new ve(e);
};
function Iu(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let i = n.child(r), s = e.child(r);
    if (i == s) {
      t += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(s))
      return t;
    if (i.isText && i.text != s.text) {
      let o = i.text, l = s.text, a = 0;
      for (; o[a] == l[a]; a++)
        t++;
      return a && a < o.length && a < l.length && _u(o.charCodeAt(a - 1)) && Bu(o.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || s.content.size) {
      let o = Iu(i.content, s.content, t + 1);
      if (o != null)
        return o;
    }
    t += i.nodeSize;
  }
}
function Pu(n, e, t, r) {
  for (let i = n.childCount, s = e.childCount; ; ) {
    if (i == 0 || s == 0)
      return i == s ? null : { a: t, b: r };
    let o = n.child(--i), l = e.child(--s), a = o.nodeSize;
    if (o == l) {
      t -= a, r -= a;
      continue;
    }
    if (!o.sameMarkup(l))
      return { a: t, b: r };
    if (o.isText && o.text != l.text) {
      let c = o.text, u = l.text, d = c.length, f = u.length;
      for (; d > 0 && f > 0 && c[d - 1] == u[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < c.length && _u(c.charCodeAt(d - 1)) && Bu(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (o.content.size || l.content.size) {
      let c = Pu(o.content, l.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= a, r -= a;
  }
}
function Bu(n) {
  return n >= 56320 && n < 57344;
}
function _u(n) {
  return n >= 55296 && n < 56320;
}
class x {
  /**
  @internal
  */
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null)
      for (let r = 0; r < e.length; r++)
        this.size += e[r].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, t, r, i = 0, s) {
    for (let o = 0, l = 0; l < t; o++) {
      let a = this.content[o], c = l + a.nodeSize;
      if (c > e && r(a, i + l, s || null, o) !== !1 && a.content.size) {
        let u = l + 1;
        a.nodesBetween(Math.max(0, e - u), Math.min(a.content.size, t - u), r, i + u);
      }
      l = c;
    }
  }
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(e, t, r, i) {
    let s = "", o = !0;
    return this.nodesBetween(e, t, (l, a) => {
      let c = l.isText ? l.text.slice(Math.max(e, a) - a, t - a) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && c || l.isTextblock) && r && (o ? o = !1 : s += r), s += c;
    }, 0), s;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(e) {
    if (!e.size)
      return this;
    if (!this.size)
      return e;
    let t = this.lastChild, r = e.firstChild, i = this.content.slice(), s = 0;
    for (t.isText && t.sameMarkup(r) && (i[i.length - 1] = t.withText(t.text + r.text), s = 1); s < e.content.length; s++)
      i.push(e.content[s]);
    return new x(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let r = [], i = 0;
    if (t > e)
      for (let s = 0, o = 0; o < t; s++) {
        let l = this.content[s], a = o + l.nodeSize;
        a > e && ((o < e || a > t) && (l.isText ? l = l.cut(Math.max(0, e - o), Math.min(l.text.length, t - o)) : l = l.cut(Math.max(0, e - o - 1), Math.min(l.content.size, t - o - 1))), r.push(l), i += l.nodeSize), o = a;
      }
    return new x(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? x.empty : e == 0 && t == this.content.length ? this : new x(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t)
      return this;
    let i = this.content.slice(), s = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new x(i, s);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new x([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new x(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let t = 0; t < this.content.length; t++)
      if (!this.content[t].eq(e.content[t]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(e) {
    let t = this.content[e];
    if (!t)
      throw new RangeError("Index " + e + " out of range for " + this);
    return t;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content[e] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    for (let t = 0, r = 0; t < this.content.length; t++) {
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Iu(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Pu(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return oi(0, e);
    if (e == this.size)
      return oi(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), s = r + i.nodeSize;
      if (s >= e)
        return s == e ? oi(t + 1, s) : oi(t, r);
      r = s;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return x.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return x.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return x.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      r += s.nodeSize, i && s.isText && e[i - 1].sameMarkup(s) ? (t || (t = e.slice(0, i)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new x(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return x.empty;
    if (e instanceof x)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new x([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
x.empty = new x([], 0);
const no = { index: 0, offset: 0 };
function oi(n, e) {
  return no.index = n, no.offset = e, no;
}
function Ri(n, e) {
  if (n === e)
    return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object"))
    return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t)
    return !1;
  if (t) {
    if (n.length != e.length)
      return !1;
    for (let r = 0; r < n.length; r++)
      if (!Ri(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Ri(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let G = class Bo {
  /**
  @internal
  */
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let t, r = !1;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      if (this.eq(s))
        return e;
      if (this.type.excludes(s.type))
        t || (t = e.slice(0, i));
      else {
        if (s.type.excludes(this.type))
          return e;
        !r && s.type.rank > this.type.rank && (t || (t = e.slice(0, i)), t.push(this), r = !0), t && t.push(s);
      }
    }
    return t || (t = e.slice()), r || t.push(this), t;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && Ri(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[t.type];
    if (!r)
      throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return r.create(t.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, t) {
    if (e == t)
      return !0;
    if (e.length != t.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!e[r].eq(t[r]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return Bo.none;
    if (e instanceof Bo)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
G.none = [];
class Mr extends Error {
}
class O {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(e, t, r) {
    this.content = e, this.openStart = t, this.openEnd = r;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(e, t) {
    let r = Fu(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new O(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new O(zu(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return O.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new O(x.fromJSON(e, t.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let r = 0, i = 0;
    for (let s = e.firstChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.firstChild)
      r++;
    for (let s = e.lastChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.lastChild)
      i++;
    return new O(e, r, i);
  }
}
O.empty = new O(x.empty, 0, 0);
function zu(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), s = n.maybeChild(r), { index: o, offset: l } = n.findIndex(t);
  if (i == e || s.isText) {
    if (l != t && !n.child(o).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != o)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, s.copy(zu(s.content, e - i - 1, t - i - 1)));
}
function Fu(n, e, t, r, i, s) {
  let { index: o, offset: l } = n.findIndex(e), a = n.maybeChild(o);
  if (l == e || a.isText)
    return s && r <= 0 && i <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Fu(a.content, e - l - 1, t, o == 0 ? r - 1 : 0, o == n.childCount - 1 ? i - 1 : 0, a);
  return c && n.replaceChild(o, a.copy(c));
}
function Jh(n, e, t) {
  if (t.openStart > n.depth)
    throw new Mr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Mr("Inconsistent open depths");
  return Hu(n, e, t, 0);
}
function Hu(n, e, t, r) {
  let i = n.index(r), s = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let o = Hu(n, e, t, r + 1);
    return s.copy(s.content.replaceChild(i, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let o = n.parent, l = o.content;
      return yn(o, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: o, end: l } = Yh(t, n);
      return yn(s, Vu(n, o, l, e, r));
    }
  else return yn(s, Li(n, e, r));
}
function $u(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Mr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function _o(n, e, t) {
  let r = n.node(t);
  return $u(r, e.node(t)), r;
}
function gn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function yr(n, e, t, r) {
  let i = (e || n).node(t), s = 0, o = e ? e.index(t) : i.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (gn(n.nodeAfter, r), s++));
  for (let l = s; l < o; l++)
    gn(i.child(l), r);
  e && e.depth == t && e.textOffset && gn(e.nodeBefore, r);
}
function yn(n, e) {
  if (!n.type.validContent(e))
    throw new Mr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Vu(n, e, t, r, i) {
  let s = n.depth > i && _o(n, e, i + 1), o = r.depth > i && _o(t, r, i + 1), l = [];
  return yr(null, n, i, l), s && o && e.index(i) == t.index(i) ? ($u(s, o), gn(yn(s, Vu(n, e, t, r, i + 1)), l)) : (s && gn(yn(s, Li(n, e, i + 1)), l), yr(e, t, i, l), o && gn(yn(o, Li(t, r, i + 1)), l)), yr(r, null, i, l), new x(l);
}
function Li(n, e, t) {
  let r = [];
  if (yr(null, n, t, r), n.depth > t) {
    let i = _o(n, e, t + 1);
    gn(yn(i, Li(n, e, t + 1)), r);
  }
  return yr(e, null, t, r), new x(r);
}
function Yh(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--)
    i = e.node(s).copy(x.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class vr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.path = t, this.parentOffset = r, this.depth = t.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount)
      return null;
    let r = this.pos - this.path[this.path.length - 1], i = e.child(t);
    return r ? e.child(t).cut(r) : i;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let r = this.path[t * 3], i = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let s = 0; s < e; s++)
      i += r.child(s).nodeSize;
    return i;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0)
      return G.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let l = r;
      r = i, i = l;
    }
    let s = r.marks;
    for (var o = 0; o < s.length; o++)
      s[o].type.spec.inclusive === !1 && (!i || !s[o].isInSet(i.marks)) && (s = s[o--].removeFromSet(s));
    return s;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline)
      return null;
    let r = t.marks, i = e.parent.maybeChild(e.index());
    for (var s = 0; s < r.length; s++)
      r[s].type.spec.inclusive === !1 && (!i || !r[s].isInSet(i.marks)) && (r = r[s--].removeFromSet(r));
    return r;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--)
      if (this.start(t) <= e && this.end(t) >= e)
        return t;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(e = this, t) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!t || t(this.node(r))))
        return new Di(this, e, r);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  /**
  @internal
  */
  toString() {
    let e = "";
    for (let t = 1; t <= this.depth; t++)
      e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size))
      throw new RangeError("Position " + t + " out of range");
    let r = [], i = 0, s = t;
    for (let o = e; ; ) {
      let { index: l, offset: a } = o.content.findIndex(s), c = s - a;
      if (r.push(o, l, i + a), !c || (o = o.child(l), o.isText))
        break;
      s = c - 1, i += a + 1;
    }
    return new vr(t, r, s);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Ra.get(e);
    if (r)
      for (let s = 0; s < r.elts.length; s++) {
        let o = r.elts[s];
        if (o.pos == t)
          return o;
      }
    else
      Ra.set(e, r = new Xh());
    let i = r.elts[r.i] = vr.resolve(e, t);
    return r.i = (r.i + 1) % Qh, i;
  }
}
class Xh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Qh = 12, Ra = /* @__PURE__ */ new WeakMap();
class Di {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.depth = r;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Zh = /* @__PURE__ */ Object.create(null);
let Kt = class zo {
  /**
  @internal
  */
  constructor(e, t, r, i = G.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || x.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(e) {
    return this.content.child(e);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    this.content.forEach(e);
  }
  /**
  Invoke a callback for all descendant nodes recursively overlapping
  the given two positions that are relative to start of this
  node's content. This includes all ancestors of the nodes
  containing the two positions. The callback is invoked with the
  node, its position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(e, t, r, i = 0) {
    this.content.nodesBetween(e, t, r, i, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(e, t, r, i) {
    return this.content.textBetween(e, t, r, i);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(e, t, r) {
    return this.type == e && Ri(this.attrs, t || e.defaultAttrs || Zh) && G.sameSet(this.marks, r || G.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new zo(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new zo(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, t = this.content.size, r = !1) {
    if (e == t)
      return O.empty;
    let i = this.resolve(e), s = this.resolve(t), o = r ? 0 : i.sharedDepth(t), l = i.start(o), c = i.node(o).content.cut(i.pos - l, s.pos - l);
    return new O(c, i.depth - o, s.depth - o);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, t, r) {
    return Jh(this.resolve(e), this.resolve(t), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: i } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t)
        return null;
      if (i == e || t.isText)
        return t;
      e -= i + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: t, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: r };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: t, offset: r } = this.content.findIndex(e);
    if (r < e)
      return { node: this.content.child(t), index: t, offset: r };
    let i = this.content.child(t - 1);
    return { node: i, index: t - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return vr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return vr.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, r) {
    let i = !1;
    return t > e && this.nodesBetween(e, t, (s) => (r.isInSet(s.marks) && (i = !0), !i)), i;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Wu(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, t, r = x.empty, i = 0, s = r.childCount) {
    let o = this.contentMatchAt(e).matchFragment(r, i, s), l = o && o.matchFragment(this.content, t);
    if (!l || !l.validEnd)
      return !1;
    for (let a = i; a < s; a++)
      if (!this.type.allowsMarks(r.child(a).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, t, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let s = this.contentMatchAt(e).matchType(r), o = s && s.matchFragment(this.content, t);
    return o ? o.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), Da(this.type.attrs, this.attrs, "node", this.type.name);
    let e = G.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Da(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!G.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Node.fromJSON");
    let r;
    if (t.marks) {
      if (!Array.isArray(t.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      r = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, r);
    }
    let i = x.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Kt.prototype.text = void 0;
const La = (() => {
  let { stack: n } = new Error("/");
  if (!n || !/\n\s*at\s/.test(n))
    return (t) => t;
  let e = /* @__PURE__ */ Object.create(null);
  return (t) => (e[t], t);
})();
class Ii extends Kt {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Wu(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return La(this.text.slice(e, t));
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new Ii(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Ii(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(La(this.text.slice(e, t)));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function Wu(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Da(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class kn {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, t) {
    let r = new ep(e, t);
    if (r.next == null)
      return kn.empty;
    let i = Uu(r);
    r.next && r.err("Unexpected trailing text");
    let s = lp(op(i));
    return ap(s, r), s;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let t = 0; t < this.next.length; t++)
      if (this.next[t].type == e)
        return this.next[t].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, t = 0, r = e.childCount) {
    let i = this;
    for (let s = t; i && s < r; s++)
      i = i.matchType(e.child(s).type);
    return i;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs()))
        return t;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let t = 0; t < this.next.length; t++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[t].type == e.next[r].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(e, t = !1, r = 0) {
    let i = [this];
    function s(o, l) {
      let a = o.matchFragment(e, r);
      if (a && (!t || a.validEnd))
        return x.from(l.map((c) => c.createAndFill()));
      for (let c = 0; c < o.next.length; c++) {
        let { type: u, next: d } = o.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = s(d, l.concat(u));
          if (f)
            return f;
        }
      }
      return null;
    }
    return s(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(e) {
    for (let r = 0; r < this.wrapCache.length; r += 2)
      if (this.wrapCache[r] == e)
        return this.wrapCache[r + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
    for (; r.length; ) {
      let i = r.shift(), s = i.match;
      if (s.matchType(e)) {
        let o = [];
        for (let l = i; l.type; l = l.via)
          o.push(l.type);
        return o.reverse();
      }
      for (let o = 0; o < s.next.length; o++) {
        let { type: l, next: a } = s.next[o];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in t) && (!i.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), t[l.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  /**
  @internal
  */
  toString() {
    let e = [];
    function t(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && t(r.next[i].next);
    }
    return t(this), e.map((r, i) => {
      let s = i + (r.validEnd ? "*" : " ") + " ";
      for (let o = 0; o < r.next.length; o++)
        s += (o ? ", " : "") + r.next[o].type.name + "->" + e.indexOf(r.next[o].next);
      return s;
    }).join(`
`);
  }
}
kn.empty = new kn(!0);
class ep {
  constructor(e, t) {
    this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
}
function Uu(n) {
  let e = [];
  do
    e.push(tp(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function tp(n) {
  let e = [];
  do
    e.push(np(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function np(n) {
  let e = sp(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = rp(n, e);
    else
      break;
  return e;
}
function Ia(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function rp(n, e) {
  let t = Ia(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Ia(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function ip(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r)
    return [r];
  let i = [];
  for (let s in t) {
    let o = t[s];
    o.isInGroup(e) && i.push(o);
  }
  return i.length == 0 && n.err("No node type or group '" + e + "' found"), i;
}
function sp(n) {
  if (n.eat("(")) {
    let e = Uu(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = ip(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function op(n) {
  let e = [[]];
  return i(s(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(o, l, a) {
    let c = { term: a, to: l };
    return e[o].push(c), c;
  }
  function i(o, l) {
    o.forEach((a) => a.to = l);
  }
  function s(o, l) {
    if (o.type == "choice")
      return o.exprs.reduce((a, c) => a.concat(s(c, l)), []);
    if (o.type == "seq")
      for (let a = 0; ; a++) {
        let c = s(o.exprs[a], l);
        if (a == o.exprs.length - 1)
          return c;
        i(c, l = t());
      }
    else if (o.type == "star") {
      let a = t();
      return r(l, a), i(s(o.expr, a), a), [r(a)];
    } else if (o.type == "plus") {
      let a = t();
      return i(s(o.expr, l), a), i(s(o.expr, a), a), [r(a)];
    } else {
      if (o.type == "opt")
        return [r(l)].concat(s(o.expr, l));
      if (o.type == "range") {
        let a = l;
        for (let c = 0; c < o.min; c++) {
          let u = t();
          i(s(o.expr, a), u), a = u;
        }
        if (o.max == -1)
          i(s(o.expr, a), a);
        else
          for (let c = o.min; c < o.max; c++) {
            let u = t();
            r(a, u), i(s(o.expr, a), u), a = u;
          }
        return [r(a)];
      } else {
        if (o.type == "name")
          return [r(l, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function ju(n, e) {
  return e - n;
}
function Pa(n, e) {
  let t = [];
  return r(e), t.sort(ju);
  function r(i) {
    let s = n[i];
    if (s.length == 1 && !s[0].term)
      return r(s[0].to);
    t.push(i);
    for (let o = 0; o < s.length; o++) {
      let { term: l, to: a } = s[o];
      !l && t.indexOf(a) == -1 && r(a);
    }
  }
}
function lp(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Pa(n, 0));
  function t(r) {
    let i = [];
    r.forEach((o) => {
      n[o].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == l && (c = i[u][1]);
        Pa(n, a).forEach((u) => {
          c || i.push([l, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let s = e[r.join(",")] = new kn(r.indexOf(n.length - 1) > -1);
    for (let o = 0; o < i.length; o++) {
      let l = i[o][1].sort(ju);
      s.next.push({ type: i[o][0], next: e[l.join(",")] || t(l) });
    }
    return s;
  }
}
function ap(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], s = !i.validEnd, o = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: c } = i.next[l];
      o.push(a.name), s && !(a.isText || a.hasRequiredAttrs()) && (s = !1), r.indexOf(c) == -1 && r.push(c);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ku(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function qu(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let i = n[r], s = e && e[r];
    if (s === void 0)
      if (i.hasDefault)
        s = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(s);
    t[r] = s;
  }
  return t;
}
function Gu(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new up(n, r, e[r]);
  return t;
}
let Fo = class Ju {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Gu(e, r.attrs), this.defaultAttrs = Ku(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == kn.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let e in this.attrs)
      if (this.attrs[e].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : qu(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, t, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Kt(this, this.computeAttrs(e), x.from(t), G.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = x.from(t), this.checkContent(t), new Kt(this, this.computeAttrs(e), t, G.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, t, r) {
    if (e = this.computeAttrs(e), t = x.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o)
        return null;
      t = o.append(t);
    }
    let i = this.contentMatch.matchFragment(t), s = i && i.fillBefore(x.empty, !0);
    return s ? new Kt(this, e, t.append(s), G.setFrom(r)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd)
      return !1;
    for (let r = 0; r < e.childCount; r++)
      if (!this.allowsMarks(e.child(r).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  /**
  @internal no longer useful, but called by old prosemirror-view versions
  */
  checkAttrs(e) {
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(e) {
    if (this.markSet == null)
      return !0;
    for (let t = 0; t < e.length; t++)
      if (!this.allowsMarkType(e[t].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let t;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? t && t.push(e[r]) : t || (t = e.slice(0, r));
    return t ? t.length ? t : G.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => r[s] = new Ju(s, t, o));
    let i = t.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let s in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
};
function cp(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let s = i === null ? "null" : typeof i;
    if (r.indexOf(s) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class up {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? cp(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class ks {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Gu(e, i.attrs), this.excluded = null;
    let s = Ku(this.attrs);
    this.instance = s ? new G(this, s) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new G(this, qu(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((s, o) => r[s] = new ks(s, i++, t, o)), r;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++)
      e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (e[t].type == this)
        return e[t];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class Yu {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = ve.from(e.nodes), t.marks = ve.from(e.marks || {}), this.nodes = Fo.compile(this.spec.nodes, this), this.marks = ks.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let s = this.nodes[i], o = s.spec.content || "", l = s.spec.marks;
      if (s.contentMatch = r[o] || (r[o] = kn.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = l == "_" ? null : l ? Ba(this, l.split(" ")) : l == "" || !s.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let s = this.marks[i], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : Ba(this, o.split(" "));
    }
    this.nodeFromJSON = (i) => Kt.fromJSON(this, i), this.markFromJSON = (i) => G.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof Fo) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let r = this.nodes.text;
    return new Ii(r, r.defaultAttrs, e, G.setFrom(t));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  /**
  @internal
  */
  nodeType(e) {
    let t = this.nodes[e];
    if (!t)
      throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function Ba(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], s = n.marks[i], o = s;
    if (s)
      t.push(s);
    else
      for (let l in n.marks) {
        let a = n.marks[l];
        (i == "_" || a.spec.group && a.spec.group.split(" ").indexOf(i) > -1) && t.push(o = a);
      }
    if (!o)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function dp(n) {
  return n.tag != null;
}
function fp(n) {
  return n.style != null;
}
class qt {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (dp(i))
        this.tags.push(i);
      else if (fp(i)) {
        let s = /[^=]*/.exec(i.style)[0];
        r.indexOf(s) < 0 && r.push(s), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node)
        return !1;
      let s = e.nodes[i.node];
      return s.contentMatch.matchType(s);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, t = {}) {
    let r = new za(this, t, !1);
    return r.addAll(e, G.none, t.from, t.to), r.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, t = {}) {
    let r = new za(this, t, !0);
    return r.addAll(e, G.none, t.from, t.to), O.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let s = this.tags[i];
      if (mp(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
        if (s.getAttrs) {
          let o = s.getAttrs(e);
          if (o === !1)
            continue;
          s.attrs = o || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, t, r, i) {
    for (let s = i ? this.styles.indexOf(i) + 1 : 0; s < this.styles.length; s++) {
      let o = this.styles[s], l = o.style;
      if (!(l.indexOf(e) != 0 || o.context && !r.matchesContext(o.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != t))) {
        if (o.getAttrs) {
          let a = o.getAttrs(t);
          if (a === !1)
            continue;
          o.attrs = a || void 0;
        }
        return o;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let t = [];
    function r(i) {
      let s = i.priority == null ? 50 : i.priority, o = 0;
      for (; o < t.length; o++) {
        let l = t[o];
        if ((l.priority == null ? 50 : l.priority) < s)
          break;
      }
      t.splice(o, 0, i);
    }
    for (let i in e.marks) {
      let s = e.marks[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = Fa(o)), o.mark || o.ignore || o.clearMark || (o.mark = i);
      });
    }
    for (let i in e.nodes) {
      let s = e.nodes[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = Fa(o)), o.node || o.ignore || o.mark || (o.node = i);
      });
    }
    return t;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new qt(e, qt.schemaRules(e)));
  }
}
const Xu = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  body: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, hp = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Qu = { ol: !0, ul: !0 }, Or = 1, Ho = 2, br = 4;
function _a(n, e, t) {
  return e != null ? (e ? Or : 0) | (e === "full" ? Ho : 0) : n && n.whitespace == "pre" ? Or | Ho : t & ~br;
}
class li {
  constructor(e, t, r, i, s, o) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = o, this.content = [], this.activeMarks = G.none, this.match = s || (o & br ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(x.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Or)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let s = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = s.withText(s.text.slice(0, s.text.length - i[0].length));
      }
    }
    let t = x.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(x.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Xu.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class za {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, s, o = _a(null, t.preserveWhitespace, 0) | (r ? br : 0);
    i ? s = new li(i.type, i.attrs, G.none, !0, t.topMatch || i.type.contentMatch, o) : r ? s = new li(null, null, G.none, !0, null, o) : s = new li(e.schema.topNodeType, null, G.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let r = e.nodeValue, i = this.top, s = i.options & Ho ? "full" : this.localPreserveWS || (i.options & Or) > 0, { schema: o } = this.parser;
    if (s === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (s)
        if (s === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (o.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(o.linebreakReplacement.create())) {
          let l = r.split(/\r?\n|\r/);
          for (let a = 0; a < l.length; a++)
            a && this.insertNode(o.linebreakReplacement.create(), t, !0), l[a] && this.insertNode(o.text(l[a]), t, !/\S/.test(l[a]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let l = i.content[i.content.length - 1], a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
      }
      r && this.insertNode(o.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, r) {
    let i = this.localPreserveWS, s = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let o = e.nodeName.toLowerCase(), l;
    Qu.hasOwnProperty(o) && this.parser.normalizeLists && pp(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : hp.hasOwnProperty(o))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let c, u = this.needsBlock;
      if (Xu.hasOwnProperty(o))
        s.content.length && s.content[0].isInline && this.open && (this.open--, s = this.top), c = !0, s.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = a && a.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), c && this.sync(s), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, t);
      c && this.addElementByRule(e, a, c, a.consuming === !1 ? l : void 0);
    }
    this.localPreserveWS = i;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  // Called for ignored nodes
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, t) {
    let r = e.style;
    if (r && r.length)
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let s = this.parser.matchedStyles[i], o = r.getPropertyValue(s);
        if (o)
          for (let l = void 0; ; ) {
            let a = this.parser.matchStyle(s, o, this, l);
            if (!a)
              break;
            if (a.ignore)
              return null;
            if (a.clearMark ? t = t.filter((c) => !a.clearMark(c)) : t = t.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
              l = a;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, t, r, i) {
    let s, o;
    if (t.node)
      if (o = this.parser.schema.nodes[t.node], o.isLeaf)
        this.insertNode(o.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let a = this.enter(o, t.attrs || null, r, t.preserveWhitespace);
        a && (s = !0, r = a);
      }
    else {
      let a = this.parser.schema.marks[t.mark];
      r = r.concat(a.create(t.attrs));
    }
    let l = this.top;
    if (o && o.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, r, !1));
    else {
      let a = e;
      typeof t.contentElement == "string" ? a = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? a = t.contentElement(e) : t.contentElement && (a = t.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1);
    }
    s && this.sync(l) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let s = r || 0;
    for (let o = r ? e.childNodes[r] : e.firstChild, l = i == null ? null : e.childNodes[i]; o != l; o = o.nextSibling, ++s)
      this.findAtPoint(e, s), this.addDOM(o, t);
    this.findAtPoint(e, s);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, s;
    for (let o = this.open, l = 0; o >= 0; o--) {
      let a = this.nodes[o], c = a.findWrapping(e);
      if (c && (!i || i.length > c.length + l) && (i = c, s = a, !c.length))
        break;
      if (a.solid) {
        if (r)
          break;
        l += 2;
      }
    }
    if (!i)
      return null;
    this.sync(s);
    for (let o = 0; o < i.length; o++)
      t = this.enterInner(i[o], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let s = this.textblockFromContext();
      s && (t = this.enterInner(s, null, t));
    }
    let i = this.findPlace(e, t, r);
    if (i) {
      this.closeExtra();
      let s = this.top;
      s.match && (s.match = s.match.matchType(e.type));
      let o = G.none;
      for (let l of i.concat(e.marks))
        (s.type ? s.type.allowsMarkType(l.type) : Ha(l.type, e.type)) && (o = l.addToSet(o));
      return s.content.push(e.mark(o)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, r, i) {
    let s = this.findPlace(e.create(t), r, !1);
    return s && (s = this.enterInner(e, t, r, !0, i)), s;
  }
  // Open a node of the given type
  enterInner(e, t, r, i = !1, s) {
    this.closeExtra();
    let o = this.top;
    o.match = o.match && o.match.matchType(e);
    let l = _a(e, s, o.options);
    o.options & br && o.content.length == 0 && (l |= br);
    let a = G.none;
    return r = r.filter((c) => (o.type ? o.type.allowsMarkType(c.type) : Ha(c.type, e)) ? (a = c.addToSet(a), !1) : !0), this.nodes.push(new li(e, t, a, i, null, l)), this.open++, r;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--)
        this.nodes[t - 1].content.push(this.nodes[t].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let t = this.open; t >= 0; t--) {
      if (this.nodes[t] == e)
        return this.open = t, !0;
      this.localPreserveWS && (this.nodes[t].options |= Or);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].node == e && this.find[r].offset == t && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, r) {
    if (e != t && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), s = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), o = (l, a) => {
      for (; l >= 0; l--) {
        let c = t[l];
        if (c == "") {
          if (l == t.length - 1 || l == 0)
            continue;
          for (; a >= s; a--)
            if (o(l - 1, a))
              return !0;
          return !1;
        } else {
          let u = a > 0 || a == 0 && i ? this.nodes[a].type : r && a >= s ? r.node(a - s).type : null;
          if (!u || u.name != c && !u.isInGroup(c))
            return !1;
          a--;
        }
      }
      return !0;
    };
    return o(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let t = e.depth; t >= 0; t--) {
        let r = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
        if (r && r.isTextblock && r.defaultAttrs)
          return r;
      }
    for (let t in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[t];
      if (r.isTextblock && r.defaultAttrs)
        return r;
    }
  }
}
function pp(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Qu.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function mp(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Fa(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Ha(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let s = [], o = (l) => {
      s.push(l);
      for (let a = 0; a < l.edgeCount; a++) {
        let { type: c, next: u } = l.edge(a);
        if (c == e || s.indexOf(u) < 0 && o(u))
          return !0;
      }
    };
    if (o(i.contentMatch))
      return !0;
  }
}
class En {
  /**
  Create a serializer. `nodes` should map node names to functions
  that take a node and return a description of the corresponding
  DOM. `marks` does the same for mark names, but also gets an
  argument that tells it whether the mark's content is block or
  inline content (for typical use, it'll always be inline). A mark
  serializer may be `null` to indicate that marks of that type
  should not be serialized.
  */
  constructor(e, t) {
    this.nodes = e, this.marks = t;
  }
  /**
  Serialize the content of this fragment to a DOM fragment. When
  not in the browser, the `document` option, containing a DOM
  document, should be passed so that the serializer can create
  nodes.
  */
  serializeFragment(e, t = {}, r) {
    r || (r = ai(t).createDocumentFragment());
    let i = r, s = [];
    return e.forEach((o) => {
      if (s.length || o.marks.length) {
        let l = 0, a = 0;
        for (; l < s.length && a < o.marks.length; ) {
          let c = o.marks[a];
          if (!this.marks[c.type.name]) {
            a++;
            continue;
          }
          if (!c.eq(s[l][0]) || c.type.spec.spanning === !1)
            break;
          l++, a++;
        }
        for (; l < s.length; )
          i = s.pop()[1];
        for (; a < o.marks.length; ) {
          let c = o.marks[a++], u = this.serializeMark(c, o.isInline, t);
          u && (s.push([c, i]), i.appendChild(u.dom), i = u.contentDOM || u.dom);
        }
      }
      i.appendChild(this.serializeNodeInner(o, t));
    }), r;
  }
  /**
  @internal
  */
  serializeNodeInner(e, t) {
    if (e.isText)
      return ai(t).createTextNode(e.text);
    let { dom: r, contentDOM: i } = Ci(ai(t), this.nodes[e.type.name](e), null, e.attrs);
    if (i) {
      if (e.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, t, i);
    }
    return r;
  }
  /**
  Serialize this node to a DOM node. This can be useful when you
  need to serialize a part of a document, as opposed to the whole
  document. To serialize a whole document, use
  [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
  its [content](https://prosemirror.net/docs/ref/#model.Node.content).
  */
  serializeNode(e, t = {}) {
    let r = this.serializeNodeInner(e, t);
    for (let i = e.marks.length - 1; i >= 0; i--) {
      let s = this.serializeMark(e.marks[i], e.isInline, t);
      s && ((s.contentDOM || s.dom).appendChild(r), r = s.dom);
    }
    return r;
  }
  /**
  @internal
  */
  serializeMark(e, t, r = {}) {
    let i = this.marks[e.type.name];
    return i && Ci(ai(r), i(e, t), null, e.attrs);
  }
  static renderSpec(e, t, r = null, i) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : Ci(e, t, r, i);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new En(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(e) {
    let t = $a(e.nodes);
    return t.text || (t.text = (r) => r.text), t;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(e) {
    return $a(e.marks);
  }
}
function $a(n) {
  let e = {};
  for (let t in n) {
    let r = n[t].spec.toDOM;
    r && (e[t] = r);
  }
  return e;
}
function ai(n) {
  return n.document || window.document;
}
const Va = /* @__PURE__ */ new WeakMap();
function gp(n) {
  let e = Va.get(n);
  return e === void 0 && Va.set(n, e = yp(n)), e;
}
function yp(n) {
  let e = null;
  function t(r) {
    if (r && typeof r == "object")
      if (Array.isArray(r))
        if (typeof r[0] == "string")
          e || (e = []), e.push(r);
        else
          for (let i = 0; i < r.length; i++)
            t(r[i]);
      else
        for (let i in r)
          t(r[i]);
  }
  return t(n), e;
}
function Ci(n, e, t, r) {
  if (e.nodeType == 1)
    return { dom: e };
  if (e.dom && e.dom.nodeType == 1)
    return e;
  let i = e[0], s;
  if (typeof i != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (r && (s = gp(r)) && s.indexOf(e) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = i.indexOf(" ");
  o > 0 && (t = i.slice(0, o), i = i.slice(o + 1));
  let l, a = t ? n.createElementNS(t, i) : n.createElement(i), c = e[1], u = 1;
  if (c && typeof c == "object" && c.nodeType == null && !Array.isArray(c)) {
    u = 2;
    for (let d in c)
      if (c[d] != null) {
        let f = d.indexOf(" ");
        f > 0 ? a.setAttributeNS(d.slice(0, f), d.slice(f + 1), c[d]) : d == "style" && a.style ? a.style.cssText = c[d] : a.setAttribute(d, c[d]);
      }
  }
  for (let d = u; d < e.length; d++) {
    let f = e[d];
    if (f === 0) {
      if (d < e.length - 1 || d > u)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: a, contentDOM: a };
    } else if (typeof f == "string")
      a.appendChild(n.createTextNode(f));
    else {
      let { dom: h, contentDOM: m } = Ci(n, f, t, r);
      if (a.appendChild(h), m) {
        if (l)
          throw new RangeError("Multiple content holes");
        l = m;
      }
    }
  }
  return { dom: a, contentDOM: l };
}
const Zu = 65535, ed = Math.pow(2, 16);
function bp(n, e) {
  return n + e * ed;
}
function Wa(n) {
  return n & Zu;
}
function kp(n) {
  return (n - (n & Zu)) / ed;
}
const td = 1, nd = 2, Ti = 4, rd = 8;
class $o {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & rd) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (td | Ti)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (nd | Ti)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Ti) > 0;
  }
}
class $e {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && $e.empty)
      return $e.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Wa(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + kp(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0, s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? i : 0);
      if (a > e)
        break;
      let c = this.ranges[l + s], u = this.ranges[l + o], d = a + c;
      if (e <= d) {
        let f = c ? e == a ? -1 : e == d ? 1 : t : t, h = a + i + (f < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (t < 0 ? a : d) ? null : bp(l / 3, e - a), g = 0;
        return c && (g |= e == a ? nd : e == d ? td : Ti, (t < 0 ? e != a : e != d) && (g |= rd)), new $o(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new $o(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Wa(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e)
        break;
      let c = this.ranges[l + s], u = a + c;
      if (e <= u && l == i * 3)
        return !0;
      r += this.ranges[l + o] - c;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, s = 0; i < this.ranges.length; i += 3) {
      let o = this.ranges[i], l = o - (this.inverted ? s : 0), a = o + (this.inverted ? 0 : s), c = this.ranges[i + t], u = this.ranges[i + r];
      e(l, l + c, a, a + u), s += u - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new $e(this.ranges, !this.inverted);
  }
  /**
  Create a step map that contains both the replaced ranges in
  `this` and those in `other`, which should start from the
  document produced by `this`. Will merge overlapping ranges. Note
  that composed ranges may not map positions precisely the same as
  separate ranges. They are mostly useful to inspect the form of
  the combined changes made by a group of steps.
  */
  compose(e) {
    if (!this.ranges.length)
      return e;
    if (!e.ranges.length)
      return this;
    let t = new Ua(this), r = new Ua(e), i = [];
    for (; ; ) {
      if (t.fromA == 1e9 && r.fromA == 1e9)
        return new $e(i);
      let s, o, l, a;
      for (t.fromB < r.fromA ? ({ fromA: s, del: l, ins: a } = t, o = t.fromB + a, t.next()) : ({ del: l, ins: a } = r, s = r.fromA - t.off, o = r.fromA + l, r.next()); ; )
        if (t.fromB < r.fromA && t.fromB < o) {
          let c = Math.min(t.fromB + t.ins, o) - t.fromB;
          l += t.del - c, a += t.ins - c, o = Math.max(o, t.fromB + t.ins), t.next();
        } else if (r.fromA < o) {
          let c = Math.min(r.fromA + r.del, o) - r.fromA;
          l += r.del - c, a += r.ins - c, o = Math.max(o, r.fromA + r.del), r.next();
        } else
          break;
      i.push(s, l, a);
    }
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(e) {
    return e == 0 ? $e.empty : new $e(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
$e.empty = new $e([]);
class Ua {
  constructor(e) {
    this.fromA = -1, this.fromB = -1, this.del = 0, this.ins = 0, this.off = 0, this.i = 0, this.ranges = e.ranges, this.inverted = e.inverted, this.next();
  }
  next() {
    return this.off += this.ins - this.del, this.i == this.ranges.length ? (this.fromA = this.fromB = 1e9, this.ins = this.del = 0) : this.inverted ? (this.fromB = this.ranges[this.i++], this.ins = this.ranges[this.i++], this.del = this.ranges[this.i++], this.fromA = this.fromB - this.off) : (this.fromA = this.ranges[this.i++], this.del = this.ranges[this.i++], this.ins = this.ranges[this.i++], this.fromB = this.fromA + this.off), this;
  }
}
class Nr {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, r = 0, i = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || t);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(e = 0, t = this.maps.length) {
    return new Nr(this._maps, this.mirror, e, t);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let t = e.from, r = this._maps.length; t < e.to; t++) {
      let i = e.getMirror(t);
      i != null && (i = i < t && i >= e.from ? r + (i - e.from) : void 0), this.appendMap(e._maps[t], i);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++)
        if (this.mirror[t] == e)
          return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let t = e.to - 1, r = this._maps.length + (e.to - e.from); t >= e.from; t--) {
      let i = e.getMirror(t);
      i != null && (i = i > t && i < e.to ? r - (i - e.from) - 1 : void 0), this.appendMap(e._maps[t].invert(), i);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Nr();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, t = 1) {
    if (this.mirror)
      return this._map(e, t, !0);
    for (let r = this.from; r < this.to; r++)
      e = this._maps[r].map(e, t);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0;
    for (let s = this.from; s < this.to; s++) {
      let o = this._maps[s], l = o.mapResult(e, t);
      if (l.recover != null) {
        let a = this.getMirror(s);
        if (a != null && a > s && a < this.to) {
          s = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      i |= l.delInfo, e = l.pos;
    }
    return r ? e : new $o(e, i, null);
  }
}
const ro = /* @__PURE__ */ Object.create(null);
class we {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return $e.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(e) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(e, t) {
    if (!t || !t.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let r = ro[t.stepType];
    if (!r)
      throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, t) {
    if (e in ro)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ro[e] = t, t.prototype.jsonID = e, t;
  }
}
class he {
  /**
  @internal
  */
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new he(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new he(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return he.ok(e.replace(t, r, i));
    } catch (s) {
      if (s instanceof Mr)
        return he.fail(s.message);
      throw s;
    }
  }
}
function Sl(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let s = n.child(i);
    s.content.size && (s = s.copy(Sl(s.content, e, s))), s.isInline && (s = e(s, t, i)), r.push(s);
  }
  return x.fromArray(r);
}
class gt extends we {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), s = new O(Sl(t.content, (o, l) => !o.isAtom || !l.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), i), t.openStart, t.openEnd);
    return he.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      if (r.isInline && r.isAtom) {
        let s = this.mark.addToSet(r.marks);
        if (!G.sameSet(s, r.marks)) {
          let o = Math.max(this.from, i), l = Math.min(this.to, i + r.nodeSize);
          Pi(yt, o, l, this.mark, t);
          for (let a of r.marks)
            a.isInSet(s) || Pi(gt, o, l, a, t);
        }
      }
    }), t.length == 1 ? t[0] : new Wt(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new gt(t, r, this.mark);
  }
  merge(e) {
    return e instanceof gt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new gt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new gt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
we.jsonID("addMark", gt);
class yt extends we {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new O(Sl(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return he.fromReplace(e, this.from, this.to, r);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      r.isInline && r.isAtom && this.mark.isInSet(r.marks) && Pi(gt, Math.max(this.from, i), Math.min(this.to, i + r.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new Wt(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new yt(t, r, this.mark);
  }
  merge(e) {
    return e instanceof yt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new yt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new yt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
we.jsonID("removeMark", yt);
function Pi(n, e, t, r, i) {
  let s = i.length ? i[i.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(r) ? i[i.length - 1] = new n(s.from, t, r) : i.push(new n(e, t, r));
}
class Wt extends we {
  constructor(e) {
    super(), this.steps = e;
  }
  apply(e) {
    for (let t of this.steps) {
      let r = t.apply(e);
      if (!r.doc)
        return r;
      e = r.doc;
    }
    return new he(e, null);
  }
  invert(e) {
    let t = [];
    for (let r of this.steps) {
      let i = r.invert(e);
      i instanceof Wt ? i.steps.forEach((s) => t.push(s)) : t.push(i);
    }
    return new Wt(t);
  }
  map(e) {
    let t = [];
    for (let r of this.steps) {
      let i = r.map(e);
      i && t.push(i);
    }
    return t.length ? new Wt(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((r) => r.stepType == "addMark" || r.stepType == "removeMark"))
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new Wt(t.steps.map((r) => we.fromJSON(e, r)));
  }
}
we.jsonID("markSet", Wt);
class Ut extends we {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return he.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return he.fromReplace(e, this.pos, this.pos + 1, new O(x.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Ut(this.pos, t.marks[i]);
        return new Ut(this.pos, this.mark);
      }
    }
    return new Sn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ut(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Ut(t.pos, e.markFromJSON(t.mark));
  }
}
we.jsonID("addNodeMark", Ut);
class Sn extends we {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return he.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return he.fromReplace(e, this.pos, this.pos + 1, new O(x.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Ut(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Sn(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new Sn(t.pos, e.markFromJSON(t.mark));
  }
}
we.jsonID("removeNodeMark", Sn);
class ye extends we {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, r, i = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && Vo(e, this.from, this.to) ? he.fail("Structure replace would overwrite content") : he.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new $e([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new ye(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && ye.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new ye(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof ye) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? O.empty : new O(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new ye(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? O.empty : new O(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new ye(e.from, this.to, t, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new ye(t.from, t.to, O.fromJSON(e, t.slice), !!t.structure);
  }
}
ye.MAP_BIAS = 1;
we.jsonID("replace", ye);
class Te extends we {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, s, o, l = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = s, this.insert = o, this.structure = l;
  }
  apply(e) {
    if (this.structure && (Vo(e, this.from, this.gapFrom) || Vo(e, this.gapTo, this.to)))
      return he.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return he.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? he.fromReplace(e, this.from, this.to, r) : he.fail("Content does not fit in gap");
  }
  getMap() {
    return new $e([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new Te(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || s > r.pos || i > s ? null : new Te(t.pos, r.pos, i, s, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new Te(t.from, t.to, t.gapFrom, t.gapTo, O.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
we.jsonID("replaceAround", Te);
function Vo(n, e, t) {
  let r = n.resolve(e), i = t - e, s = r.depth;
  for (; i > 0 && s > 0 && r.indexAfter(s) == r.node(s).childCount; )
    s--, i--;
  if (i > 0) {
    let o = r.node(s).maybeChild(r.indexAfter(s));
    for (; i > 0; ) {
      if (!o || o.isLeaf)
        return !0;
      o = o.firstChild, i--;
    }
  }
  return !1;
}
function Sp(n, e, t, r) {
  let i = [];
  n.doc.nodesBetween(e, t, (s, o, l) => {
    if (!s.isInline)
      return;
    let a = s.marks;
    if (!r.isInSet(a) && l.type.allowsMarkType(r.type)) {
      let c = Math.max(o, e), u = Math.min(o + s.nodeSize, t);
      Pi(gt, c, u, r, i);
    }
  }), i.forEach((s) => n.step(s));
}
function wp(n, e, t, r) {
  let i = [], s = 0;
  n.doc.nodesBetween(e, t, (o, l) => {
    if (!o.isInline || !o.isAtom)
      return;
    s++;
    let a = null;
    if (r instanceof ks) {
      let c = o.marks, u;
      for (; u = r.isInSet(c); )
        (a || (a = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(o.marks) && (a = [r]) : a = o.marks;
    if (a && a.length) {
      let c = Math.min(l + o.nodeSize, t);
      for (let u = 0; u < a.length; u++) {
        let d = a[u], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == s - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = c, f.step = s) : i.push({ style: d, from: Math.max(l, e), to: c, step: s });
      }
    }
  }), i.forEach((o) => n.step(new yt(o.from, o.to, o.style)));
}
function wl(n, e, t, r = t.contentMatch, i = !0) {
  let s = n.doc.nodeAt(e), o = [], l = e + 1;
  for (let a = 0; a < s.childCount; a++) {
    let c = s.child(a), u = l + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      o.push(new ye(l, u, O.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new yt(l, u, c.marks[f]));
      if (i && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new O(x.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), o.push(new ye(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = u;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(x.empty, !0);
    n.replace(l, l, new O(a, 0, 0));
  }
  for (let a = o.length - 1; a >= 0; a--)
    n.step(o[a]);
}
function xp(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Xn(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, s = 0; ; --r) {
    let o = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - s;
    if (r < n.depth && o.canReplace(l, a, t))
      return r;
    if (r == 0 || o.type.spec.isolating || !xp(o, l, a))
      break;
    l && (i = 1), a < o.childCount && (s = 1);
  }
  return null;
}
function Cp(n, e, t) {
  let { $from: r, $to: i, depth: s } = e, o = r.before(s + 1), l = i.after(s + 1), a = o, c = l, u = x.empty, d = 0;
  for (let m = s, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, u = x.from(r.node(m).copy(u)), d++) : a--;
  let f = x.empty, h = 0;
  for (let m = s, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = x.from(i.node(m).copy(f)), h++) : c++;
  n.step(new Te(a, c, o, l, new O(u.append(f), d, h), u.size - d, !0));
}
function xl(n, e, t = null, r = n) {
  let i = Tp(n, e), s = i && Ep(r, e);
  return s ? i.map(ja).concat({ type: e, attrs: t }).concat(s.map(ja)) : null;
}
function ja(n) {
  return { type: n, attrs: null };
}
function Tp(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.contentMatchAt(r).findWrapping(e);
  if (!s)
    return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(r, i, o) ? s : null;
}
function Ep(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.child(r), o = e.contentMatch.findWrapping(s.type);
  if (!o)
    return null;
  let a = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let c = r; a && c < i; c++)
    a = a.matchType(t.child(c).type);
  return !a || !a.validEnd ? null : o;
}
function Ap(n, e, t) {
  let r = x.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (r.size) {
      let l = t[o].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = x.from(t[o].type.create(t[o].attrs, r));
  }
  let i = e.start, s = e.end;
  n.step(new Te(i, s, i, s, new O(r, 0, 0), t.length, !0));
}
function Mp(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, l) => {
    let a = typeof i == "function" ? i(o) : i;
    if (o.isTextblock && !o.hasMarkup(r, a) && vp(n.doc, n.mapping.slice(s).map(l), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && sd(n, o, l, s), wl(n, n.mapping.slice(s).map(l, 1), r, void 0, c === null);
      let u = n.mapping.slice(s), d = u.map(l, 1), f = u.map(l + o.nodeSize, 1);
      return n.step(new Te(d, f, d + 1, f - 1, new O(x.from(r.create(a, null, o.marks)), 0, 0), 1, !0)), c === !0 && id(n, o, l, s), !1;
    }
  });
}
function id(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.isText) {
      let o, l = /\r?\n|\r/g;
      for (; o = l.exec(i.text); ) {
        let a = n.mapping.slice(r).map(t + 1 + s + o.index);
        n.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function sd(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(r).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function vp(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Op(n, e, t, r, i) {
  let s = n.doc.nodeAt(e);
  if (!s)
    throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(r, null, i || s.marks);
  if (s.isLeaf)
    return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Te(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new O(x.from(o), 0, 0), 1, !0));
}
function Lt(n, e, t = 1, r) {
  let i = n.resolve(e), s = i.depth - t, o = r && r[r.length - 1] || i.parent;
  if (s < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !o.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let c = i.depth - 1, u = t - 2; c > s; c--, u--) {
    let d = i.node(c), f = i.index(c);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[u + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let l = i.indexAfter(s), a = r && r[0];
  return i.node(s).canReplaceWith(l, l, a ? a.type : i.node(s + 1).type);
}
function Np(n, e, t = 1, r) {
  let i = n.doc.resolve(e), s = x.empty, o = x.empty;
  for (let l = i.depth, a = i.depth - t, c = t - 1; l > a; l--, c--) {
    s = x.from(i.node(l).copy(s));
    let u = r && r[c];
    o = x.from(u ? u.type.create(u.attrs, o) : i.node(l).copy(o));
  }
  n.step(new ye(e, e, new O(s.append(o), t, t), !0));
}
function en(n, e) {
  let t = n.resolve(e), r = t.index();
  return od(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Rp(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let s = e.child(i), o = s.type == r ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks))
      return !1;
  }
  return t.validEnd;
}
function od(n, e) {
  return !!(n && e && !n.isLeaf && Rp(n, e));
}
function Ss(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let s, o, l = r.index(i);
    if (i == r.depth ? (s = r.nodeBefore, o = r.nodeAfter) : t > 0 ? (s = r.node(i + 1), l++, o = r.node(i).maybeChild(l)) : (s = r.node(i).maybeChild(l - 1), o = r.node(i + 1)), s && !s.isTextblock && od(s, o) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Lp(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (i && o.inlineContent) {
    let u = o.whitespace == "pre", d = !!o.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    sd(n, u.node(), u.before(), l);
  }
  o.inlineContent && wl(n, e + t - 1, o, s.node().contentMatchAt(s.index()), r == null);
  let a = n.mapping.slice(l), c = a.map(e - t);
  if (n.step(new ye(c, a.map(e + t, -1), O.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    id(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function Dp(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let s = r.index(i);
      if (r.node(i).canReplaceWith(s, s, t))
        return r.before(i + 1);
      if (s > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let s = r.indexAfter(i);
      if (r.node(i).canReplaceWith(s, s, t))
        return r.after(i + 1);
      if (s < r.node(i).childCount)
        return null;
    }
  return null;
}
function ld(n, e, t) {
  let r = n.resolve(e);
  if (!t.content.size)
    return e;
  let i = t.content;
  for (let s = 0; s < t.openStart; s++)
    i = i.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = r.depth; o >= 0; o--) {
      let l = o == r.depth ? 0 : r.pos <= (r.start(o + 1) + r.end(o + 1)) / 2 ? -1 : 1;
      for (let a = 0; a < 2; a++) {
        if (a) {
          if (!l)
            break;
          l = -l;
        }
        let c = r.index(o) + (l > 0 ? 1 : 0), u = r.node(o), d = !1;
        if (s == 1)
          d = u.canReplace(c, c, i);
        else {
          let f = u.contentMatchAt(c).findWrapping(i.firstChild.type);
          d = f && u.canReplaceWith(c, c, f[0]);
        }
        if (d)
          return l == 0 ? r.pos : l < 0 ? r.before(o + 1) : r.after(o + 1);
      }
    }
  return null;
}
function ws(n, e, t = e, r = O.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), s = n.resolve(t);
  return ad(i, s, r) ? new ye(e, t, r) : new Ip(i, s, r).fit();
}
function ad(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Ip {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = x.empty;
    for (let i = 0; i <= e.depth; i++) {
      let s = e.node(i);
      this.frontier.push({
        type: s.type,
        match: s.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = x.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let s = this.placed, o = r.depth, l = i.depth;
    for (; o && l && s.childCount == 1; )
      s = s.firstChild.content, o--, l--;
    let a = new O(s, o, l);
    return e > -1 ? new Te(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new ye(r.pos, i.pos, a) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let s = t.firstChild;
      if (t.childCount > 1 && (i = 0), s.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      t = s.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, s = null;
        r ? (s = Ka(this.unplaced.content, r - 1).firstChild, i = s.content) : i = this.unplaced.content;
        let o = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: c } = this.frontier[l], u, d = null;
          if (t == 1 && (o ? c.matchType(o.type) || (d = c.fillBefore(x.from(o), !1)) : s && a.compatibleContent(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: s, inject: d };
          if (t == 2 && o && (u = c.findWrapping(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: s, wrap: u };
          if (s && c.matchType(s.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced;
    return qa(e, -1) <= t ? !1 : (this.unplaced.size > 1 && qa(e, 1) > r && r++, this.unplaced = new O(e, t + 1, r), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Ka(e, t);
    if (i.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + i.size;
      this.unplaced = new O(ur(e, t - 1, 1), t - 1, s ? t - 1 : r);
    } else
      this.unplaced = new O(ur(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: s }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (s)
      for (let g = 0; g < s.length; g++)
        this.openFrontierNode(s[g]);
    let o = this.unplaced, l = r ? r.content : o.content, a = o.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      d = d.matchFragment(i);
    }
    let h = l.size + e - (o.content.size - o.openEnd);
    for (; c < l.childCount; ) {
      let g = l.child(c), y = d.matchType(g.type);
      if (!y)
        break;
      c++, (c > 1 || a == 0 || g.content.size) && (d = y, u.push(cd(g.mark(f.allowedMarks(g.marks)), c == 1 ? a : 0, c == l.childCount ? h : -1)));
    }
    let m = c == l.childCount;
    m || (h = -1), this.placed = dr(this.placed, t, x.from(u)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, y = u[u.length - 1]; y && g < h; g++)
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), y = y.lastChild;
    this.unplaced = m ? e == 0 ? O.empty : new O(ur(o.content, e - 1, 1), e - 1, h < 0 ? o.openEnd : e - 1) : new O(ur(o.content, e, c), e, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !io(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = io(e, t, i, r, s);
      if (o) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: c } = this.frontier[l], u = io(e, l, c, a, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: t, fit: o, move: s ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = dr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), s = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = dr(this.placed, this.depth, x.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(x.empty, !0);
    t.childCount && (this.placed = dr(this.placed, this.frontier.length, t));
  }
}
function ur(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(ur(n.firstChild.content, e - 1, t)));
}
function dr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(dr(n.lastChild.content, e - 1, t)));
}
function Ka(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function cd(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, cd(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(x.empty, !0)))), n.copy(r);
}
function io(n, e, t, r, i) {
  let s = n.node(e), o = i ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type))
    return null;
  let l = r.fillBefore(s.content, !0, o);
  return l && !Pp(t, s.content, o) ? l : null;
}
function Pp(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Bp(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function qa(n, e) {
  for (let t = 0; ; t++) {
    let r = e < 0 ? n.firstChild : n.lastChild;
    if (!r || r.isAtom)
      return t;
    n = r.content;
  }
}
function _p(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), s = n.doc.resolve(t);
  if (ad(i, s, r))
    return n.step(new ye(e, t, r));
  let o = dd(i, s);
  o[o.length - 1] == 0 && o.pop();
  let l = -(i.depth + 1);
  o.unshift(l);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    o.indexOf(f) > -1 ? l = f : i.before(f) == h && o.splice(1, 0, -f);
  }
  let a = o.indexOf(l), c = [], u = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (c.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = u - 1; f >= 0; f--) {
    let h = c[f], m = Bp(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      u = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < o.length; g++) {
        let y = o[(g + a) % o.length], b = !0;
        y < 0 && (b = !1, y = -y);
        let E = i.node(y - 1), C = i.index(y - 1);
        if (E.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(y), b ? s.after(y) : t, new O(ud(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = o.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = o[f];
    h < 0 || (e = i.before(h), t = s.after(h));
  }
}
function ud(n, e, t, r, i) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(ud(s.content, e + 1, t, r, s)));
  }
  if (e > r) {
    let s = i.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(x.empty, !0));
  }
  return n;
}
function zp(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Dp(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new O(x.from(r), 0, 0));
}
function Fp(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let o = r.sharedDepth(t), l = !1;
    for (let a = r.depth; a > o; a--)
      r.node(a).type.spec.isolating && (l = !0);
    for (let a = i.depth; a > o; a--)
      i.node(a).type.spec.isolating && (l = !0);
    if (!l) {
      for (let a = r.depth; a > 0 && e == r.start(a); a--)
        e = r.before(a);
      for (let a = i.depth; a > 0 && t == i.start(a); a--)
        t = i.before(a);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let s = dd(r, i);
  for (let o = 0; o < s.length; o++) {
    let l = s[o], a = o == s.length - 1;
    if (a && l == 0 || r.node(l).type.contentMatch.validEnd)
      return n.delete(r.start(l), i.end(l));
    if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
      return n.delete(r.before(l), i.after(l));
  }
  for (let o = 1; o <= r.depth && o <= i.depth; o++)
    if (e - r.start(o) == r.depth - o && t > r.end(o) && i.end(o) - t != i.depth - o && r.start(o - 1) == i.start(o - 1) && r.node(o - 1).canReplace(r.index(o - 1), i.index(o - 1)))
      return n.delete(r.before(o), t);
  n.delete(e, t);
}
function dd(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let s = n.start(i);
    if (s < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (s == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == s - 1) && t.push(i);
  }
  return t;
}
class Vn extends we {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return he.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs)
      r[s] = t.attrs[s];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return he.fromReplace(e, this.pos, this.pos + 1, new O(x.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return $e.empty;
  }
  invert(e) {
    return new Vn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Vn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Vn(t.pos, t.attr, t.value);
  }
}
we.jsonID("attr", Vn);
class Rr extends we {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      t[i] = e.attrs[i];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return he.ok(r);
  }
  getMap() {
    return $e.empty;
  }
  invert(e) {
    return new Rr(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new Rr(t.attr, t.value);
  }
}
we.jsonID("docAttr", Rr);
let Un = class extends Error {
};
Un = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Un.prototype = Object.create(Error.prototype);
Un.prototype.constructor = Un;
Un.prototype.name = "TransformError";
class Cl {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Nr();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed)
      throw new Un(t.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  Return a single range, in post-transform document positions,
  that covers all content changed by this transform. Returns null
  if no replacements are made. Note that this will ignore changes
  that add/remove marks without replacing the underlying content.
  */
  changedRange() {
    let e = 1e9, t = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((s, o, l, a) => {
        e = Math.min(e, l), t = Math.max(t, a);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  /**
  @internal
  */
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, t = e, r = O.empty) {
    let i = ws(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new O(x.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, O.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(e, t, r) {
    return _p(this, e, t, r), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(e, t, r) {
    return zp(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Fp(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Cp(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Lp(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Ap(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Mp(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Op(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Vn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new Rr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Ut(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof G)
      t.isInSet(r.marks) && this.step(new Sn(e, t));
    else {
      let i = r.marks, s, o = [];
      for (; s = t.isInSet(i); )
        o.push(new Sn(e, s)), i = s.removeFromSet(i);
      for (let l = o.length - 1; l >= 0; l--)
        this.step(o[l]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(e, t = 1, r) {
    return Np(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Sp(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return wp(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return wl(this, e, t, r), this;
  }
}
const so = /* @__PURE__ */ Object.create(null);
class H {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new fd(e.min(t), e.max(t))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++)
      if (e[t].$from.pos != e[t].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(e, t = O.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let l = 0; l < o.length; l++) {
      let { $from: a, $to: c } = o[l], u = e.mapping.slice(s);
      e.replaceRange(u.map(a.pos), u.map(c.pos), l ? O.empty : t), l == 0 && Ya(e, s, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let s = 0; s < i.length; s++) {
      let { $from: o, $to: l } = i[s], a = e.mapping.slice(r), c = a.map(o.pos), u = a.map(l.pos);
      s ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), Ya(e, r, t.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, t, r = !1) {
    let i = e.parent.inlineContent ? new P(e) : Pn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? Pn(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, r) : Pn(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, r);
      if (o)
        return o;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Je(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Pn(e, e, 0, 0, 1) || new Je(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Pn(e, e, e.content.size, e.childCount, -1) || new Je(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = so[t.type];
    if (!r)
      throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, t) {
    if (e in so)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return so[e] = t, t.prototype.jsonID = e, t;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return P.between(this.$anchor, this.$head).getBookmark();
  }
}
H.prototype.visible = !0;
class fd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Ga = !1;
function Ja(n) {
  !Ga && !n.parent.inlineContent && (Ga = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class P extends H {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Ja(e), Ja(t), super(e, t);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent)
      return H.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new P(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = O.empty) {
    if (super.replace(e, t), t == O.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof P && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new xs(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new P(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, r = t) {
    let i = e.resolve(t);
    return new this(i, r == t ? i : e.resolve(r));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, t, r) {
    let i = e.pos - t.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let s = H.findFrom(t, r, !0) || H.findFrom(t, -r, !0);
      if (s)
        t = s.$head;
      else
        return H.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (H.findFrom(e, -r, !0) || H.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new P(e, t);
  }
}
H.jsonID("text", P);
class xs {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new xs(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return P.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class D extends H {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: i } = t.mapResult(this.anchor), s = e.resolve(i);
    return r ? H.near(s) : new D(s);
  }
  content() {
    return new O(x.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof D && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Tl(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new D(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new D(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
D.prototype.visible = !1;
H.jsonID("node", D);
class Tl {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new xs(r, r) : new Tl(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && D.isSelectable(r) ? new D(t) : H.near(t);
  }
}
class Je extends H {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = O.empty) {
    if (t == O.empty) {
      e.delete(0, e.doc.content.size);
      let r = H.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new Je(e);
  }
  map(e) {
    return new Je(e);
  }
  eq(e) {
    return e instanceof Je;
  }
  getBookmark() {
    return Hp;
  }
}
H.jsonID("all", Je);
const Hp = {
  map() {
    return this;
  },
  resolve(n) {
    return new Je(n);
  }
};
function Pn(n, e, t, r, i, s = !1) {
  if (e.inlineContent)
    return P.create(n, t);
  for (let o = r - (i > 0 ? 0 : 1); i > 0 ? o < e.childCount : o >= 0; o += i) {
    let l = e.child(o);
    if (l.isAtom) {
      if (!s && D.isSelectable(l))
        return D.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Pn(n, l, t + i, i < 0 ? l.childCount : 0, i, s);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function Ya(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof ye || i instanceof Te))
    return;
  let s = n.mapping.maps[r], o;
  s.forEach((l, a, c, u) => {
    o == null && (o = u);
  }), n.setSelection(H.near(n.doc.resolve(o), t));
}
const Xa = 1, ci = 2, Qa = 4;
class $p extends Cl {
  /**
  @internal
  */
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  /**
  The transaction's current selection. This defaults to the editor
  selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
  transaction, but can be overwritten with
  [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
  */
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  /**
  Update the transaction's current selection. Will determine the
  selection that the editor gets when the transaction is applied.
  */
  setSelection(e) {
    if (e.$from.doc != this.doc)
      throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | Xa) & ~ci, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & Xa) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= ci, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(e) {
    return G.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  /**
  Add a mark to the set of stored marks.
  */
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Remove a mark or mark type from the set of stored marks.
  */
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Whether the stored marks were explicitly set for this transaction.
  */
  get storedMarksSet() {
    return (this.updated & ci) > 0;
  }
  /**
  @internal
  */
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~ci, this.storedMarks = null;
  }
  /**
  Update the timestamp for the transaction.
  */
  setTime(e) {
    return this.time = e, this;
  }
  /**
  Replace the current selection with the given slice.
  */
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  /**
  Replace the selection with the given node. When `inheritMarks` is
  true and the content is inline, it inherits the marks from the
  place where it is inserted.
  */
  replaceSelectionWith(e, t = !0) {
    let r = this.selection;
    return t && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || G.none))), r.replaceWith(this, e), this;
  }
  /**
  Delete the selection.
  */
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  /**
  Replace the given range, or the selection if no range is given,
  with a text node containing the given string.
  */
  insertText(e, t, r) {
    let i = this.doc.type.schema;
    if (t == null)
      return e ? this.replaceSelectionWith(i.text(e), !0) : this.deleteSelection();
    {
      if (r == null && (r = t), !e)
        return this.deleteRange(t, r);
      let s = this.storedMarks;
      if (!s) {
        let o = this.doc.resolve(t);
        s = r == t ? o.marks() : o.marksAcross(this.doc.resolve(r));
      }
      return this.replaceRangeWith(t, r, i.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(H.near(this.selection.$to)), this;
    }
  }
  /**
  Store a metadata property in this transaction, keyed either by
  name or by plugin.
  */
  setMeta(e, t) {
    return this.meta[typeof e == "string" ? e : e.key] = t, this;
  }
  /**
  Retrieve a metadata property for a given name or plugin.
  */
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  /**
  Returns true if this transaction doesn't contain any metadata,
  and can thus safely be extended.
  */
  get isGeneric() {
    for (let e in this.meta)
      return !1;
    return !0;
  }
  /**
  Indicate that the editor should scroll the selection into view
  when updated to the state produced by this transaction.
  */
  scrollIntoView() {
    return this.updated |= Qa, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & Qa) > 0;
  }
}
function Za(n, e) {
  return !e || !n ? n : n.bind(e);
}
class fr {
  constructor(e, t, r) {
    this.name = e, this.init = Za(t.init, r), this.apply = Za(t.apply, r);
  }
}
const Vp = [
  new fr("doc", {
    init(n) {
      return n.doc || n.schema.topNodeType.createAndFill();
    },
    apply(n) {
      return n.doc;
    }
  }),
  new fr("selection", {
    init(n, e) {
      return n.selection || H.atStart(e.doc);
    },
    apply(n) {
      return n.selection;
    }
  }),
  new fr("storedMarks", {
    init(n) {
      return n.storedMarks || null;
    },
    apply(n, e, t, r) {
      return r.selection.$cursor ? n.storedMarks : null;
    }
  }),
  new fr("scrollToSelection", {
    init() {
      return 0;
    },
    apply(n, e) {
      return n.scrolledIntoView ? e + 1 : e;
    }
  })
];
class oo {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = Vp.slice(), t && t.forEach((r) => {
      if (this.pluginsByKey[r.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
      this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new fr(r.key, r.spec.state, r));
    });
  }
}
class Fn {
  /**
  @internal
  */
  constructor(e) {
    this.config = e;
  }
  /**
  The schema of the state's document.
  */
  get schema() {
    return this.config.schema;
  }
  /**
  The plugins that are active in this state.
  */
  get plugins() {
    return this.config.plugins;
  }
  /**
  Apply the given transaction to produce a new state.
  */
  apply(e) {
    return this.applyTransaction(e).state;
  }
  /**
  @internal
  */
  filterTransaction(e, t = -1) {
    for (let r = 0; r < this.config.plugins.length; r++)
      if (r != t) {
        let i = this.config.plugins[r];
        if (i.spec.filterTransaction && !i.spec.filterTransaction.call(i, e, this))
          return !1;
      }
    return !0;
  }
  /**
  Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
  returns the precise transactions that were applied (which might
  be influenced by the [transaction
  hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
  plugins) along with the new state.
  */
  applyTransaction(e) {
    if (!this.filterTransaction(e))
      return { state: this, transactions: [] };
    let t = [e], r = this.applyInner(e), i = null;
    for (; ; ) {
      let s = !1;
      for (let o = 0; o < this.config.plugins.length; o++) {
        let l = this.config.plugins[o];
        if (l.spec.appendTransaction) {
          let a = i ? i[o].n : 0, c = i ? i[o].state : this, u = a < t.length && l.spec.appendTransaction.call(l, a ? t.slice(a) : t, c, r);
          if (u && r.filterTransaction(u, o)) {
            if (u.setMeta("appendedTransaction", e), !i) {
              i = [];
              for (let d = 0; d < this.config.plugins.length; d++)
                i.push(d < o ? { state: r, n: t.length } : { state: this, n: 0 });
            }
            t.push(u), r = r.applyInner(u), s = !0;
          }
          i && (i[o] = { state: r, n: t.length });
        }
      }
      if (!s)
        return { state: r, transactions: t };
    }
  }
  /**
  @internal
  */
  applyInner(e) {
    if (!e.before.eq(this.doc))
      throw new RangeError("Applying a mismatched transaction");
    let t = new Fn(this.config), r = this.config.fields;
    for (let i = 0; i < r.length; i++) {
      let s = r[i];
      t[s.name] = s.apply(e, this[s.name], this, t);
    }
    return t;
  }
  /**
  Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
  */
  get tr() {
    return new $p(this);
  }
  /**
  Create a new state.
  */
  static create(e) {
    let t = new oo(e.doc ? e.doc.type.schema : e.schema, e.plugins), r = new Fn(t);
    for (let i = 0; i < t.fields.length; i++)
      r[t.fields[i].name] = t.fields[i].init(e, r);
    return r;
  }
  /**
  Create a new state based on this one, but with an adjusted set
  of active plugins. State fields that exist in both sets of
  plugins are kept unchanged. Those that no longer exist are
  dropped, and those that are new are initialized using their
  [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
  configuration object..
  */
  reconfigure(e) {
    let t = new oo(this.schema, e.plugins), r = t.fields, i = new Fn(t);
    for (let s = 0; s < r.length; s++) {
      let o = r[s].name;
      i[o] = this.hasOwnProperty(o) ? this[o] : r[s].init(e, i);
    }
    return i;
  }
  /**
  Serialize this state to JSON. If you want to serialize the state
  of plugins, pass an object mapping property names to use in the
  resulting JSON object to plugin objects. The argument may also be
  a string or number, in which case it is ignored, to support the
  way `JSON.stringify` calls `toString` methods.
  */
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((r) => r.toJSON())), e && typeof e == "object")
      for (let r in e) {
        if (r == "doc" || r == "selection")
          throw new RangeError("The JSON fields `doc` and `selection` are reserved");
        let i = e[r], s = i.spec.state;
        s && s.toJSON && (t[r] = s.toJSON.call(i, this[i.key]));
      }
    return t;
  }
  /**
  Deserialize a JSON representation of a state. `config` should
  have at least a `schema` field, and should contain array of
  plugins to initialize the state with. `pluginFields` can be used
  to deserialize the state of plugins, by associating plugin
  instances with the property names they use in the JSON object.
  */
  static fromJSON(e, t, r) {
    if (!t)
      throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema)
      throw new RangeError("Required config field 'schema' missing");
    let i = new oo(e.schema, e.plugins), s = new Fn(i);
    return i.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = Kt.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = H.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (r)
          for (let l in r) {
            let a = r[l], c = a.spec.state;
            if (a.key == o.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(t, l)) {
              s[o.name] = c.fromJSON.call(a, e, t[l], s);
              return;
            }
          }
        s[o.name] = o.init(e, s);
      }
    }), s;
  }
}
function hd(n, e, t) {
  for (let r in n) {
    let i = n[r];
    i instanceof Function ? i = i.bind(e) : r == "handleDOMEvents" && (i = hd(i, e, {})), t[r] = i;
  }
  return t;
}
class me {
  /**
  Create a plugin.
  */
  constructor(e) {
    this.spec = e, this.props = {}, e.props && hd(e.props, this, this.props), this.key = e.key ? e.key.key : pd("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const lo = /* @__PURE__ */ Object.create(null);
function pd(n) {
  return n in lo ? n + "$" + ++lo[n] : (lo[n] = 0, n + "$");
}
class Me {
  /**
  Create a plugin key.
  */
  constructor(e = "key") {
    this.key = pd(e);
  }
  /**
  Get the active plugin with this key, if any, from an editor
  state.
  */
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  /**
  Get the plugin's state from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const Be = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n)
      return e;
};
function jn(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
}
let Wo = null;
function pt(n, e, t) {
  let r = Wo || (Wo = document.createRange());
  return r.setEnd(n, t ?? n.nodeValue.length), r.setStart(n, e || 0), r;
}
function Wp() {
  Wo = null;
}
function kr(n, e, t, r) {
  return t && (tc(n, e, t, r, -1) || tc(n, e, t, r, 1));
}
const ec = /^(img|br|input|textarea|hr)$/i;
function tc(n, e, t, r, i) {
  for (var s; ; ) {
    if (n == t && e == r)
      return !0;
    if (e == (i < 0 ? 0 : Ce(n))) {
      let o = n.parentNode;
      if (!o || !_(o) || _(n) && Lr(n) || ec.test(n.nodeName) || n.contentEditable == "false")
        return !1;
      e = Be(n) + (i < 0 ? 0 : 1), n = o;
    } else if (_(n)) {
      let o = n.childNodes[e + (i < 0 ? -1 : 0)];
      if (_(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection)
          e += i;
        else
          return !1;
      else {
        if (_(o) && Lr(o) || ec.test(o.nodeName))
          return !1;
        n = o, e = i < 0 ? Ce(n) : 0;
      }
    } else
      return !1;
  }
}
function Ce(n) {
  return n.nodeType == 3 ? n.nodeValue.length : n.childNodes.length;
}
function _(n) {
  return n.nodeType == 1;
}
function be(n) {
  return n.nodeType == 3;
}
function Kn(n, e) {
  return e ? n.contains(_(e) ? e : e.parentNode) : !1;
}
function El(n, e) {
  for (; ; ) {
    if (be(n) && e)
      return n;
    if (_(n) && e > 0) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e - 1], e = Ce(n);
    } else if (n.parentNode && !Lr(n, !0))
      e = Be(n), n = n.parentNode;
    else
      return null;
  }
}
function Al(n, e) {
  for (; ; ) {
    if (be(n) && e < n.nodeValue.length)
      return n;
    if (_(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !Lr(n, !0))
      e = Be(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function Up(n, e, t) {
  for (let r = e == 0, i = e == Ce(n); r || i; ) {
    if (n == t)
      return !0;
    let s = Be(n);
    if (n = n.parentNode, !n)
      return !1;
    r = r && s == 0, i = i && s == Ce(n) - 1;
  }
  return !1;
}
function Lr(n, e = !1) {
  let t;
  for (let r = n; r && !(t = r.pmViewDesc); r = r.parentNode)
    ;
  return t && t.node && (!e || t.node.isBlock) && (t.dom == n || t.contentDOM == n);
}
function Cs(n) {
  return n.focusNode && kr(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
}
function md(n, e) {
  n.collapse(e.anchorNode, e.anchorOffset), (e.focusNode != e.anchorNode || e.focusOffset != e.anchorOffset) && n.extend(e.focusNode, e.focusOffset);
}
function jp(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function Kp(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; )
    e = e.shadowRoot.activeElement;
  return e;
}
function qp(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let r = n.caretPositionFromPoint(e, t);
      if (r)
        return { node: r.offsetNode, offset: Math.min(Ce(r.offsetNode), r.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let r = n.caretRangeFromPoint(e, t);
    if (r)
      return { node: r.startContainer, offset: Math.min(Ce(r.startContainer), r.startOffset) };
  }
}
const bt = typeof navigator < "u" ? navigator : null, nc = typeof document < "u" ? document : null, Xt = bt && bt.userAgent || "", it = /gecko\/(\d+)/i.test(Xt) && !/edge?\//i.test(Xt);
it && +(/Firefox\/(\d+)/.exec(Xt) || [0, 0])[1];
const Uo = /Chrome\/(\d+)/.exec(Xt), Ve = !!Uo, gd = Uo ? +Uo[1] : 0, Ne = !!bt && /Apple Computer/.test(bt.vendor), Gp = Ne ? Number((/ Version\/(\d+(\.\d+)?)/.exec(Xt) || [0, 0])[1]) : 0, qn = Ne && (/Mobile\/\w+/.test(Xt) || !!bt && bt.maxTouchPoints > 2), Ze = qn || (bt ? /Mac/.test(bt.platform) : !1), yd = bt ? /Win/.test(bt.platform) : !1, Rt = /Android \d/.test(Xt), Ts = !!nc && "webkitFontSmoothing" in nc.documentElement.style, Jp = Ts ? +(/\bAppleWebKit\/(\d+)/.exec(Xt) || [0, 0])[1] : 0;
function Yp(n) {
  let e = n.defaultView && n.defaultView.visualViewport;
  return e ? {
    left: 0,
    right: e.width,
    top: 0,
    bottom: e.height
  } : {
    left: 0,
    right: n.documentElement.clientWidth,
    top: 0,
    bottom: n.documentElement.clientHeight
  };
}
function Ct(n, e) {
  return typeof n == "number" ? n : n[e];
}
function Xp(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, r = e.height / n.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + n.clientWidth * t,
    top: e.top,
    bottom: e.top + n.clientHeight * r
  };
}
function rc(n, e, t) {
  for (; ; )
    if (t < 0 ? e : e < Ce(n)) {
      if (be(n))
        return mt(pt(n, e + (t < 0 ? -1 : 0), e + (t > 0 ? 1 : 0)), -t);
      let r = n.childNodes[t < 0 ? e - 1 : e];
      if (be(r))
        n = r, e = t < 0 ? r.nodeValue.length : 0;
      else return _(r) ? mt(r, -t) : null;
    } else {
      if (Lr(n, !0) || !n.parentNode)
        return null;
      e = Be(n) + (t < 0 ? 0 : 1), n = n.parentNode;
    }
}
function ic(n, e, t) {
  if (!Ko(e) && e.left == 0)
    return;
  let r = n.someProp("scrollThreshold") || 0, i = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!_(o)) {
      o = jn(o);
      continue;
    }
    let l = o == s.body, a = l ? Yp(s) : Xp(o), c = 0, u = 0;
    if (e.top < a.top + Ct(r, "top") ? u = -(a.top - e.top + Ct(i, "top")) : e.bottom > a.bottom - Ct(r, "bottom") && (u = e.bottom - e.top > a.bottom - a.top ? e.top + Ct(i, "top") - a.top : e.bottom - a.bottom + Ct(i, "bottom")), e.left < a.left + Ct(r, "left") ? c = -(a.left - e.left + Ct(i, "left")) : e.right > a.right - Ct(r, "right") && (c = e.right - a.right + Ct(i, "right")), c || u)
      if (l)
        s.defaultView.scrollBy(c, u);
      else {
        let f = o.scrollLeft, h = o.scrollTop;
        u && (o.scrollTop += u), c && (o.scrollLeft += c);
        let m = o.scrollLeft - f, g = o.scrollTop - h;
        e = { left: e.left - m, top: e.top - g, right: e.right - m, bottom: e.bottom - g };
      }
    let d = l ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(d))
      break;
    o = d == "absolute" ? o.offsetParent : jn(o);
  }
}
function Qp(n) {
  let e = n.dom.getBoundingClientRect(), t = Math.max(0, e.top), r, i;
  for (let s = (e.left + e.right) / 2, o = t + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let l = n.root.elementFromPoint(s, o);
    if (!l || l == n.dom || !n.dom.contains(l))
      continue;
    let a = l.getBoundingClientRect();
    if (a.top >= t - 20) {
      r = l, i = a.top;
      break;
    }
  }
  return { refDOM: r, refTop: i, stack: bd(n.dom) };
}
function bd(n) {
  let e = [], t = n.ownerDocument;
  for (let r = n; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), n != t); r = jn(r))
    ;
  return e;
}
function Zp({ refDOM: n, refTop: e, stack: t }) {
  let r = n ? n.getBoundingClientRect().top : 0;
  kd(t, r == 0 ? 0 : r - e);
}
function kd(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: r, top: i, left: s } = n[t];
    r.scrollTop != i + e && (r.scrollTop = i + e), r.scrollLeft != s && (r.scrollLeft = s);
  }
}
let Dn = null;
function Sd(n) {
  if (n.setActive)
    return n.setActive();
  if (Dn)
    return n.focus(Dn);
  let e = bd(n);
  n.focus(Dn == null ? {
    get preventScroll() {
      return Dn = { preventScroll: !0 }, !0;
    }
  } : void 0), Dn || (Dn = !1, kd(e, 0));
}
function wd(n, e) {
  let t, r = 2e8, i, s = 0, o = e.top, l = e.top, a;
  for (let c = n.firstChild, u = 0; c; c = c.nextSibling, u++) {
    let d;
    if (_(c))
      d = c.getClientRects();
    else if (be(c))
      d = pt(c).getClientRects();
    else
      continue;
    for (let f = 0; f < d.length; f++) {
      let h = d[f];
      if (h.top <= o && h.bottom >= l) {
        o = Math.max(h.bottom, o), l = Math.min(h.top, l);
        let m = h.left > e.left ? h.left - e.left : h.right < e.left ? e.left - h.right : 0;
        if (m < r) {
          t = c, r = m, i = m && be(t) ? {
            left: h.right < e.left ? h.right : h.left,
            top: e.top
          } : e, _(c) && m && (s = u + (e.left >= (h.left + h.right) / 2 ? 1 : 0));
          continue;
        }
      } else if (h.top > e.top && (!a || a.rect.top < h.top - 20)) {
        let m = jo(e.left, h);
        (!a || (!m == !a.dx ? a.rect.top > h.top : !m)) && (a = { node: c, rect: h, dx: m, index: u });
      }
      !t && (e.left >= h.right && e.top >= h.top || e.left >= h.left && e.top >= h.bottom) && (s = u + 1);
    }
  }
  return !t && a && (t = a.node, i = {
    left: Math.max(a.rect.left, Math.min(a.rect.right, e.left)),
    top: a.rect.top
  }, s = a.index, r = a.dx), t && be(t) ? em(t, i) : !t || r ? { node: n, offset: s } : wd(t, i);
}
function em(n, e) {
  let t = n.nodeValue.length, r = document.createRange(), i;
  for (let s = 0; s < t; s++) {
    r.setEnd(n, s + 1), r.setStart(n, s);
    let o = mt(r, 1);
    if (o.top != o.bottom && Ml(e, o)) {
      i = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return r.detach(), i || { node: n, offset: 0 };
}
function Ml(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function tm(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function nm(n, e, t) {
  let { node: r, offset: i } = wd(e, t), s = -1;
  if (_(r) && !r.firstChild) {
    let o = r.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return { pos: n.docView.posFromDOM(r, i, s), affinity: xd(r, i, t) };
}
function jo(n, e) {
  return n < e.left ? e.left - n : n > e.right ? n - e.right : 0;
}
function xd(n, e, t) {
  let r = rc(n, e, -1), i = rc(n, e, 1);
  return r ? i ? r.bottom <= i.top ? t.top > (r.bottom + i.top) / 2 ? 1 : -1 : jo(t.left, r) < jo(t.left, i) ? -1 : 1 : -1 : 1;
}
function rm(n, e, t, r) {
  let i = -1, s = 0;
  for (let o = e; o != n.dom; ) {
    let l = n.docView.nearestDesc(o, !0), a;
    if (!l)
      return null;
    if (_(l.dom) && ((a = l.dom.getBoundingClientRect()).width || a.height)) {
      if (!l.contentDOM && !l.node.isText && r.left >= a.left && r.left <= a.right && r.top >= a.top && r.top <= a.bottom) {
        let c = l.node.isBlock ? r.top < (a.top + a.bottom) / 2 : r.left < (a.left + a.right) / 2;
        return { pos: c ? l.posBefore : l.posAfter, affinity: c ? 1 : -1 };
      }
      if (l.node.isBlock)
        if (l.parent && (r.top < a.top || r.top > a.bottom))
          /^T(R|BODY|HEAD|FOOT)$/.test(l.dom.nodeName) || ([i, s] = r.top < a.top ? [l.posBefore, 1] : [l.posAfter, -1]);
        else
          break;
    }
    o = l.dom.parentNode;
  }
  return i > -1 ? { pos: i, affinity: s } : {
    pos: n.docView.posFromDOM(e, t, -1),
    affinity: xd(e, t, r)
  };
}
function Cd(n, e, t) {
  let r = n.childNodes.length;
  if (r && t.top < t.bottom)
    for (let i = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = i; ; ) {
      let o = n.childNodes[s];
      if (_(o)) {
        let l = o.getClientRects();
        for (let a = 0; a < l.length; a++) {
          let c = l[a];
          if (Ml(e, c))
            return Cd(o, e, c);
        }
      }
      if ((s = (s + 1) % r) == i)
        break;
    }
  return n;
}
function im(n, e) {
  let t = n.dom.ownerDocument, r, i = 0, s = qp(t, e.left, e.top);
  s && ({ node: r, offset: i } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), l, a = 0;
  if (!o || !n.dom.contains(o)) {
    let u = n.dom.getBoundingClientRect();
    if (!Ml(e, u) || (o = Cd(n.dom, e, u), !o))
      return null;
  }
  if (Ne)
    for (let u = o; r && u; u = jn(u))
      u.draggable && (r = void 0);
  if (o = tm(o, e), r) {
    if (it && _(r) && (i = Math.min(i, r.childNodes.length), i < r.childNodes.length)) {
      let d = r.childNodes[i], f;
      d.nodeName == "IMG" && (f = d.getBoundingClientRect()).right <= e.left && f.bottom > e.top && i++;
    }
    let u;
    if (Ts && i && _(r) && _(u = r.childNodes[i - 1]) && u.contentEditable == "false" && u.getBoundingClientRect().top >= e.top && i--, r == n.dom && i == r.childNodes.length - 1 && _(r.lastChild) && e.top > r.lastChild.getBoundingClientRect().bottom)
      l = n.state.doc.content.size;
    else if (i == 0 || !_(r) || r.childNodes[i - 1].nodeName != "BR") {
      let d = rm(n, r, i, e);
      d && ({ pos: l, affinity: a } = d);
    }
  }
  l == null && ({ pos: l, affinity: a } = nm(n, o, e));
  let c = n.docView.nearestDesc(o, !0);
  return { pos: l, inside: c ? c.posAtStart - c.border : -1, affinity: a };
}
function Ko(n) {
  return n.top < n.bottom || n.left < n.right;
}
function mt(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let r = t[e < 0 ? 0 : t.length - 1];
    if (Ko(r))
      return r;
  }
  return Array.prototype.find.call(t, Ko) || n.getBoundingClientRect();
}
const sm = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function Td(n, e, t) {
  let { node: r, offset: i, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = Ts || it;
  if (be(r))
    if (o && (sm.test(r.nodeValue) || (t < 0 ? !i : i == r.nodeValue.length))) {
      let a = mt(pt(r, i, i), t);
      if (it && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
        let c = mt(pt(r, i - 1, i - 1), -1);
        if (c.top == a.top) {
          let u = mt(pt(r, i, i + 1), -1);
          if (u.top != a.top)
            return ir(u, u.left < c.left);
        }
      }
      return a;
    } else {
      let a = i, c = i, u = t < 0 ? 1 : -1;
      return t < 0 && !i ? (c++, u = -1) : t >= 0 && i == r.nodeValue.length ? (a--, u = 1) : t < 0 ? a-- : c++, ir(mt(pt(r, a, c), u), u < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && i && (t < 0 || i == Ce(r))) {
      let a = r.childNodes[i - 1];
      if (_(a))
        return ao(a.getBoundingClientRect(), !1);
    }
    if (s == null && i < Ce(r)) {
      let a = r.childNodes[i];
      if (_(a))
        return ao(a.getBoundingClientRect(), !0);
    }
    return ao(r.getBoundingClientRect(), t >= 0);
  }
  if (s == null && i && (t < 0 || i == Ce(r))) {
    let a = r.childNodes[i - 1], c = be(a) ? pt(a, Ce(a) - (o ? 0 : 1)) : _(a) && (a.nodeName != "BR" || !a.nextSibling) ? a : null;
    if (c)
      return ir(mt(c, 1), !1);
  }
  if (s == null && i < Ce(r)) {
    let a = r.childNodes[i];
    for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords; )
      a = a.nextSibling;
    let c = a ? be(a) ? pt(a, 0, o ? 0 : 1) : _(a) ? a : null : null;
    if (c)
      return ir(mt(c, -1), !0);
  }
  return ir(mt(be(r) ? pt(r) : r, -t), t >= 0);
}
function ir(n, e) {
  if (n.width == 0)
    return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function ao(n, e) {
  if (n.height == 0)
    return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function Ed(n, e, t) {
  let r = n.state, i = n.root.activeElement;
  r != e && n.updateState(e), i != n.dom && n.focus();
  try {
    return t();
  } finally {
    r != e && n.updateState(r), i != n.dom && i && i.focus();
  }
}
function om(n, e, t) {
  let r = e.selection, i = t == "up" ? r.$from : r.$to;
  return Ed(n, e, () => {
    let { node: s } = n.docView.domFromPos(i.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let l = n.docView.nearestDesc(s, !0);
      if (!l)
        break;
      if (l.node.isBlock) {
        s = l.contentDOM || l.dom;
        break;
      }
      s = l.dom.parentNode;
    }
    let o = Td(n, i.pos, 1);
    for (let l = s.firstChild; l; l = l.nextSibling) {
      let a;
      if (_(l))
        a = l.getClientRects();
      else if (be(l))
        a = pt(l, 0, l.nodeValue.length).getClientRects();
      else
        continue;
      for (let c = 0; c < a.length; c++) {
        let u = a[c];
        if (u.bottom > u.top + 1 && (t == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
const lm = /[\u0590-\u08ac]/;
function am(n, e, t) {
  let { $head: r } = e.selection;
  if (!r.parent.isTextblock)
    return !1;
  let i = r.parentOffset, s = !i, o = i == r.parent.content.size, l = n.domSelection();
  return l ? !lm.test(r.parent.textContent) || !l.modify ? t == "left" || t == "backward" ? s : o : Ed(n, e, () => {
    let a = n.domSel.readRange(), c = l.caretBidiLevel;
    l.modify("move", t, "character");
    let u = r.depth ? n.docView.domAfterPos(r.before()) : n.dom, { focusNode: d, focusOffset: f } = n.domSel.readRange(), h = d && !Kn(u, d) || a.focusNode == d && a.focusOffset == f;
    return md(l, a), c != null && (l.caretBidiLevel = c), h;
  }) : r.pos == r.start() || r.pos == r.end();
}
let sc = null, oc = null, lc = !1;
function cm(n, e, t) {
  return sc == e && oc == t ? lc : (sc = e, oc = t, lc = t == "up" || t == "down" ? om(n, e, t) : am(n, e, t));
}
class jr {
  constructor(e, t, r, i) {
    this.parent = e, this.children = t, this.dom = r, this.contentDOM = i, this.damage = 0, r.pmViewDesc = this;
  }
  // Used to check whether a given description corresponds to a
  // widget/mark/node.
  matchesWidget(e) {
    return !1;
  }
  matchesMark(e) {
    return !1;
  }
  matchesNode(e, t, r) {
    return !1;
  }
  matchesHack(e) {
    return !1;
  }
  // When parsing in-editor content (in domchange.js), we allow
  // descriptions to determine the parse rules that should be used to
  // parse them.
  parseRule(e) {
    return null;
  }
  // Used by the editor's event handler to ignore events that come
  // from certain descs.
  stopEvent(e) {
    return !1;
  }
  // The size of the content represented by this desc.
  get size() {
    let e = 0;
    for (let t = 0; t < this.children.length; t++)
      e += this.children[t].size;
    return e;
  }
  // For block nodes, this represents the space taken up by their
  // start/end tokens.
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++)
      this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let t = 0, r = this.posAtStart; ; t++) {
      let i = this.children[t];
      if (i == e)
        return r;
      r += i.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(e, t, r) {
    if (this.contentDOM && Kn(this.contentDOM, e))
      if (r < 0) {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t - 1];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.previousSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.previousSibling;
        return s ? this.posBeforeChild(o) + o.size : this.posAtStart;
      } else {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.nextSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.nextSibling;
        return s ? this.posBeforeChild(o) : this.posAtEnd;
      }
    let i;
    if (e == this.dom && this.contentDOM)
      i = t > Be(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let s = e.compareDocumentPosition(this.contentDOM);
      s & 16 ? i = t > Array.from(e.childNodes).findIndex((o) => o.contains(this.contentDOM)) : i = !(s & 4);
    } else if (this.dom.firstChild) {
      if (t == 0)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            i = !1;
            break;
          }
          if (s.previousSibling)
            break;
        }
      if (i == null && t == e.childNodes.length)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            i = !0;
            break;
          }
          if (s.nextSibling)
            break;
        }
    }
    return i ?? r > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = !1) {
    for (let r = !0, i = e; i; i = i.parentNode) {
      let s = this.getDesc(i), o;
      if (s && (!t || s.node))
        if (r && (o = s.nodeDOM) && !(_(o) ? Kn(o, e) : o == e))
          r = !1;
        else
          return s;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let r = t; r; r = r.parent)
      if (r == this)
        return t;
  }
  posFromDOM(e, t, r) {
    for (let i = e; i; i = i.parentNode) {
      let s = this.getDesc(i);
      if (s)
        return s.localPosFromDOM(e, t, r);
    }
    return -1;
  }
  // Find the desc for the node after the given pos, if any. (When a
  // parent node overrode rendering, there might not be one.)
  descAt(e) {
    for (let t = 0, r = 0; t < this.children.length; t++) {
      let i = this.children[t], s = r + i.size;
      if (r == e && s != r) {
        for (; !i.border && i.children.length; )
          for (let o = 0; o < i.children.length; o++) {
            let l = i.children[o];
            if (l.size) {
              i = l;
              break;
            }
          }
        return i;
      }
      if (e < s)
        return i.descAt(e - r - i.border);
      r = s;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM)
      return { node: this.dom, offset: 0, atom: e + 1 };
    let r = 0, i = 0;
    for (let s = 0; r < this.children.length; r++) {
      let o = this.children[r], l = s + o.size;
      if (l > e) {
        i = e - s;
        break;
      }
      s = l;
    }
    if (i)
      return this.children[r].domFromPos(i - this.children[r].border, t);
    for (; r > 0; r--) {
      let s = this.children[r - 1];
      if (s.size || !(s instanceof Md || s instanceof Ad && s.side >= 0))
        break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = r ? this.children[r - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); r--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? Be(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = r < this.children.length ? this.children[r] : null, !(!s || s.dom.parentNode == this.contentDOM); r++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? Be(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(e, t, r = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let i = -1, s = -1;
    for (let o = r, l = 0; ; l++) {
      let a = this.children[l], c = o + a.size;
      if (i == -1 && e <= c) {
        let u = o + a.border;
        if (e >= u && t <= c - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM))
          return a.parseRange(e, t, u);
        e = o;
        for (let d = l; d > 0; d--) {
          let f = this.children[d - 1];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(1)) {
            i = Be(f.dom) + 1;
            break;
          }
          e -= f.size;
        }
        i == -1 && (i = 0);
      }
      if (i > -1 && (c > t || l == this.children.length - 1)) {
        t = c;
        for (let u = l + 1; u < this.children.length; u++) {
          let d = this.children[u];
          if (d.size && d.dom.parentNode == this.contentDOM && !d.emptyChildAt(-1)) {
            s = Be(d.dom);
            break;
          }
          t += d.size;
        }
        s == -1 && (s = this.contentDOM.childNodes.length);
        break;
      }
      o = c;
    }
    return { node: this.contentDOM, from: e, to: t, fromOffset: i, toOffset: s };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length)
      return !1;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: r } = this.domFromPos(e, 0);
    if (!_(t) || r == t.childNodes.length)
      throw new RangeError("No node after pos " + e);
    return t.childNodes[r];
  }
  ignoreMutation(e) {
    return !this.contentDOM && e.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  markDamage(e) {
    e && (this.damage |= e, this.markParentDamage());
  }
  markParentDamage() {
    for (let e = this; ; ) {
      let { parent: t } = e;
      if (!t || t.damage & 1)
        break;
      t.damage |= 1, e = t;
    }
  }
  get domAtom() {
    return !1;
  }
  get ignoreForCoords() {
    return !1;
  }
  get ignoreForSelection() {
    return !1;
  }
  isText(e) {
    return !1;
  }
}
class Ad extends jr {
  constructor(e, t, r, i) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(r, () => {
      if (!s)
        return i;
      if (s.parent)
        return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let l = _(o) ? o : document.createElement("span");
      l != o && (l.appendChild(o), o = l), l.hasAttribute("contenteditable") || (l.contentEditable = "false"), l.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return !this.damage && e.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: !0 };
  }
  stopEvent(e) {
    let t = this.widget.spec.stopEvent;
    return t ? t(e) : !1;
  }
  ignoreMutation(e) {
    return e.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return !0;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}
class um extends jr {
  constructor(e, t, r, i) {
    super(e, [], t, null), this.textDOM = r, this.text = i;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(e, t) {
    return e != this.textDOM ? this.posAtStart + (t ? this.size : 0) : this.posAtStart + t;
  }
  domFromPos(e) {
    return { node: this.textDOM, offset: e };
  }
  ignoreMutation(e) {
    return e.type === "characterData" && e.target.nodeValue == e.oldValue;
  }
}
class Gt extends jr {
  constructor(e, t, r, i, s) {
    super(e, [], r, i), this.mark = t, this.spec = s;
  }
  static create(e, t, r, i) {
    let s = i.nodeViews[t.type.name], o = s && s(t, i, r);
    return (!o || !o.dom) && (o = En.renderSpec(document, t.type.spec.toDOM(t, r), null, t.attrs)), new Gt(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.damage & 4 || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return !(this.damage & 4) && this.mark.eq(e);
  }
  markDamage(e) {
    var t;
    this.damage |= e, (t = this.parent) === null || t === void 0 || t.markDamage(
      2
      /* Damage.ChildList */
    );
  }
  slice(e, t, r) {
    let i = Gt.create(this.parent, this.mark, !0, r), s = this.children, o = this.size;
    t < o && (s = qo(s, t, o, r)), e > 0 && (s = qo(s, 0, e, r));
    for (let l = 0; l < s.length; l++)
      s[l].parent = i;
    return i.children = s, i;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class Jt extends jr {
  constructor(e, t, r, i, s, o, l) {
    super(e, [], s, o), this.node = t, this.outerDeco = r, this.innerDeco = i, this.nodeDOM = l;
  }
  // By default, a node is rendered using the `toDOM` method from the
  // node type spec. But client code can use the `nodeViews` spec to
  // supply a custom node view, which can influence various aspects of
  // the way the node works.
  //
  // (Using subclassing for this was intentionally decided against,
  // since it'd require exposing a whole slew of finicky
  // implementation details to the user code that they probably will
  // never need.)
  static create(e, t, r, i, s, o) {
    let l = s.nodeViews[t.type.name], a, c = l && l(t, s, () => {
      if (!a)
        return o;
      if (a.parent)
        return a.parent.posBeforeChild(a);
    }, r, i), u = c && c.dom, d = c && c.contentDOM;
    if (t.isText) {
      if (!u)
        u = document.createTextNode(t.text);
      else if (!be(u))
        throw new RangeError("Text must be rendered as a DOM text node");
    } else u || ({ dom: u, contentDOM: d } = En.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !d && !t.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), t.type.spec.draggable && (u.draggable = !0));
    let f = u;
    return u = Nd(u, r, t), c ? a = new vd(e, t, r, i, u, d || null, f, c) : t.isText ? new Kr(e, t, r, i, u, f) : new Jt(e, t, r, i, u, d || null, f);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView)
      return null;
    let t = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM)
      t.getContent = () => this.node.content;
    else if (!this.contentLost)
      t.contentElement = this.contentDOM;
    else {
      for (let r = this.children.length - 1; r >= 0; r--) {
        let i = this.children[r];
        if (this.dom.contains(i.dom.parentNode)) {
          t.contentElement = i.dom.parentNode;
          break;
        }
      }
      if (!t.contentElement) {
        let r = e && e.find((i) => _(i) && e.indexOf(i.parentNode) < 0 && this.dom.contains(i));
        r ? t.contentElement = r : t.getContent = () => x.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, r) {
    return !this.damage && e.eq(this.node) && Bi(t, this.outerDeco) && r.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  // Syncs `this.children` to match `this.node.content` and the local
  // decorations, possibly introducing nesting for marks. Then, in a
  // separate step, syncs the DOM inside `this.contentDOM` to
  // `this.children`.
  updateChildren(e, t) {
    let r = this.node.inlineContent, i = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, l = s && s.pos < 0, a = new fm(this, o && o.node, e), c = this.node.inlineContent, u = c && this.node.isBlock;
    mm(this.node, this.innerDeco, (d, f, h) => {
      d.spec.marks ? a.syncToMarks(d.spec.marks, r, e, f) : d.type.side >= 0 && !h && a.syncToMarks(f == this.node.childCount ? G.none : this.node.child(f).marks, r, e, f), a.placeWidget(d, e, i);
    }, (d, f, h, m) => {
      a.syncToMarks(d.marks, r, e, m), u && d.isAtom && !d.isText && a.addHackNode("IMG", a.top);
      let g;
      a.findNodeMatch(d, f, h, m) || l && e.state.selection.from > i && e.state.selection.to < i + d.nodeSize && (g = a.findIndexWithChild(s.node)) > -1 && a.updateNodeAt(d, f, h, g, e, i) || a.updateNextNode(d, f, h, e, m, i) || a.addNode(d, f, h, e, i), i += d.nodeSize, c && (u = d.isAtom && !d.isText);
    }), a.syncToMarks([], r, e, 0), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.damage & 2) && (o && this.protectLocalComposition(e, o), Od(this.contentDOM, this.children, e), qn && gm(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: r, to: i } = e.state.selection;
    if (!(e.state.selection instanceof P) || r < t || i > t + this.node.content.size)
      return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode))
      return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, l = ym(this.node.content, o, r - t, i - t);
      return l < 0 ? null : { node: s, pos: l, text: o };
    } else
      return { node: s, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: r, text: i }) {
    if (this.getDesc(t))
      return;
    let s = t;
    for (; s.parentNode != this.contentDOM; s = s.parentNode) {
      for (; s.previousSibling; )
        s.parentNode.removeChild(s.previousSibling);
      for (; s.nextSibling; )
        s.parentNode.removeChild(s.nextSibling);
      s.pmViewDesc && (s.pmViewDesc = void 0);
    }
    let o = new um(this, s, t, i);
    e.input.compositionNodes.push(o), this.children = qo(this.children, r, r + i.length, e, o);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true. pos is the position before the node, or -1
  // for the document.
  update(e, t, r, i, s) {
    return this.damage & 4 || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, r, i, s), !0);
  }
  updateInner(e, t, r, i, s) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(i, s + 1), this.damage = 0;
  }
  updateOuterDeco(e) {
    if (Bi(e, this.outerDeco))
      return;
    let t = !_(this.nodeDOM), r = this.dom;
    this.dom = vl(this.dom, this.nodeDOM, Dr(this.outerDeco, this.node, t), Dr(e, this.node, t)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  // Mark this node as being the selected node.
  selectNode() {
    _(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    _(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function ac(n, e, t, r, i, s) {
  s ? vl(r, r, Dr(s, n, !1), Dr(e, n, !1)) : Nd(r, e, n);
  let o = new Jt(void 0, n, e, t, r, r, r);
  return o.contentDOM && o.updateChildren(i, 0), o;
}
class Kr extends Jt {
  constructor(e, t, r, i, s, o) {
    super(e, t, r, i, s, null, o);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; )
      e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, t, r, i) {
    return this.damage & 4 || this.damage && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.damage & 8 || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, i.trackWrites == this.nodeDOM && (i.trackWrites = null)), this.node = e, this.damage = 0, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode)
      if (t == e)
        return !0;
    return !1;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, t, r) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, r);
  }
  ignoreMutation(e) {
    return !1;
  }
  slice(e, t, r) {
    let i = this.node.cut(e, t), s = document.createTextNode(i.text);
    return new Kr(this.parent, i, this.outerDeco, this.innerDeco, s, s);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class Md extends jr {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return !this.damage && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class vd extends Jt {
  constructor(e, t, r, i, s, o, l, a) {
    super(e, t, r, i, s, o, l), this.spec = a;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(e, t, r, i, s) {
    if (this.damage & 4)
      return !1;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let o = this.spec.update(e, t, r);
      return o && this.updateInner(e, t, r, i, s), o;
    } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, r, i, s);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(e) {
    return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
}
function Od(n, e, t) {
  let r = n.firstChild, i = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], l = o.dom;
    if (l.parentNode == n) {
      for (; l != r; )
        r = cc(r), i = !0;
      r = r.nextSibling;
    } else
      i = !0, n.insertBefore(l, r);
    if (o instanceof Gt) {
      let a = r ? r.previousSibling : n.lastChild;
      Od(o.contentDOM, o.children, t), r = a ? a.nextSibling : n.firstChild;
    }
  }
  for (; r; )
    r = cc(r), i = !0;
  i && t.trackWrites == n && (t.trackWrites = null);
}
const Sr = function(n) {
  n && (this.nodeName = n);
};
Sr.prototype = /* @__PURE__ */ Object.create(null);
const fn = [new Sr()];
function Dr(n, e, t) {
  if (n.length == 0)
    return fn;
  let r = t ? fn[0] : new Sr(), i = [r];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && i.push(r = new Sr(o.nodeName));
      for (let l in o) {
        let a = o[l];
        a != null && (t && i.length == 1 && i.push(r = new Sr(e.isInline ? "span" : "div")), l == "class" ? r.class = (r.class ? r.class + " " : "") + a : l == "style" ? r.style = (r.style ? r.style + ";" : "") + a : l != "nodeName" && (r[l] = a));
      }
    }
  }
  return i;
}
function vl(n, e, t, r) {
  if (t == fn && r == fn)
    return e;
  let i = e;
  for (let s = 0; s < r.length; s++) {
    let o = r[s], l = t[s];
    if (s) {
      let a;
      l && l.nodeName == o.nodeName && i != n && (a = i.parentNode) && a.nodeName.toLowerCase() == o.nodeName || (a = document.createElement(o.nodeName), a.pmIsDeco = !0, a.appendChild(i), l = fn[0]), i = a;
    }
    dm(i, l || fn[0], o);
  }
  return i;
}
function dm(n, e, t) {
  for (let r in e)
    r != "class" && r != "style" && r != "nodeName" && !(r in t) && n.removeAttribute(r);
  for (let r in t)
    r != "class" && r != "style" && r != "nodeName" && t[r] != e[r] && n.setAttribute(r, t[r]);
  if (e.class != t.class) {
    let r = e.class ? e.class.split(" ").filter(Boolean) : [], i = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < r.length; s++)
      i.indexOf(r[s]) == -1 && n.classList.remove(r[s]);
    for (let s = 0; s < i.length; s++)
      r.indexOf(i[s]) == -1 && n.classList.add(i[s]);
    n.classList.length == 0 && n.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, i;
      for (; i = r.exec(e.style); )
        n.style.removeProperty(i[1]);
    }
    t.style && (n.style.cssText += t.style);
  }
}
function Nd(n, e, t) {
  return vl(n, n, fn, Dr(e, t, !_(n)));
}
function Bi(n, e) {
  if (n.length != e.length)
    return !1;
  for (let t = 0; t < n.length; t++)
    if (!n[t].type.eq(e[t].type))
      return !1;
  return !0;
}
function cc(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class fm {
  constructor(e, t, r) {
    this.lock = t, this.view = r, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = hm(e.node.content, e);
  }
  // Destroy and remove the children between the given indices in
  // `this.top`.
  destroyBetween(e, t) {
    if (e != t) {
      for (let r = e; r < t; r++)
        this.top.children[r].destroy();
      this.top.children.splice(e, t - e), this.changed = !0;
    }
  }
  // Destroy all remaining children in `this.top`.
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  // Sync the current stack of mark descs with the given array of
  // marks, reusing existing mark descs when possible.
  syncToMarks(e, t, r, i) {
    let s = 0, o = this.stack.length >> 1, l = Math.min(o, e.length);
    for (; s < l && (s == o - 1 ? this.top : this.stack[s + 1 << 1]).matchesMark(e[s]) && e[s].type.spec.spanning !== !1; )
      s++;
    for (; s < o; )
      this.destroyRest(), this.top.damage = 0, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
    for (; o < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let a = -1, c = this.top.children.length;
      i < this.preMatch.index && (c = Math.min(this.index + 3, c));
      for (let u = this.index; u < c; u++) {
        let d = this.top.children[u];
        if (d.matchesMark(e[o]) && !this.isLocked(d.dom)) {
          a = u;
          break;
        }
      }
      if (a < 0 && this.index < this.top.children.length) {
        let u = this.top.children[this.index];
        u instanceof Gt && !(u.damage & 4) && u.mark.type == e[o].type && u.spec.update && !this.isLocked(u.dom) && u.spec.update(e[o]) && (u.mark = e[o], a = this.index, this.changed = !0);
      }
      if (a > -1)
        a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];
      else {
        let u = Gt.create(this.top, e[o], t, r);
        this.top.children.splice(this.index, 0, u), this.top = u, this.changed = !0;
      }
      this.index = 0, o++;
    }
  }
  // Try to find a node desc matching the given data. Skip over it and
  // return true when successful.
  findNodeMatch(e, t, r, i) {
    let s = -1, o;
    if (i >= this.preMatch.index && (o = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && o.matchesNode(e, t, r))
      s = this.top.children.indexOf(o, this.index);
    else
      for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) {
        let c = this.top.children[l];
        if (c.matchesNode(e, t, r) && !this.preMatch.matched.has(c)) {
          s = l;
          break;
        }
      }
    return s < 0 ? !1 : (this.destroyBetween(this.index, s), this.index++, !0);
  }
  updateNodeAt(e, t, r, i, s, o) {
    let l = this.top.children[i];
    return l.damage & 4 && l.dom == l.contentDOM && (l.damage = 2), l.update(e, t, r, s, o) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t)
        return -1;
      if (t == this.top.contentDOM) {
        let r = e.pmViewDesc;
        if (r) {
          for (let i = this.index; i < this.top.children.length; i++)
            if (this.top.children[i] == r)
              return i;
        }
        return -1;
      }
      e = t;
    }
  }
  // Try to update the next node, if any, to the given data. Checks
  // pre-matches to avoid overwriting nodes that could still be used.
  updateNextNode(e, t, r, i, s, o) {
    for (let l = this.index; l < this.top.children.length; l++) {
      let a = this.top.children[l];
      if (a instanceof Jt) {
        let c = this.preMatch.matched.get(a);
        if (c != null && c != s)
          return !1;
        let u = a.dom, d, f = this.isLocked(u) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && !(a.damage & 4) && Bi(t, a.outerDeco));
        if (!f && a.update(e, t, r, i, o))
          return this.destroyBetween(this.index, l), a.dom != u && (this.changed = !0), this.index++, !0;
        if (!f && (d = this.recreateWrapper(a, e, t, r, i, o)))
          return this.destroyBetween(this.index, l), this.top.children[this.index] = d, d.contentDOM && (d.damage |= 2, d.updateChildren(i, o + 1), d.damage = 0), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(e, t, r, i, s, o) {
    if (e.damage & 3 || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Bi(r, e.outerDeco) || !i.eq(e.innerDeco))
      return null;
    let l = Jt.create(this.top, t, r, i, s, o);
    if (l.contentDOM) {
      l.children = e.children, e.children = [];
      for (let a of l.children)
        a.parent = l;
    }
    return e.destroy(), l;
  }
  // Insert the node as a newly created node desc.
  addNode(e, t, r, i, s) {
    let o = Jt.create(this.top, e, t, r, i, s);
    o.contentDOM && o.updateChildren(i, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, r) {
    let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (i && i.matchesWidget(e) && (e == i.widget || !i.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new Ad(this.top, e, t, r);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof Gt; )
      t = e, e = t.children[t.children.length - 1];
    (!e || // Empty textblock
    !(e instanceof Kr) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Ne || Ve) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let r = document.createElement(e);
      e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak");
      let i = new Md(this.top, [], r, null);
      t != this.top ? t.children.push(i) : t.children.splice(this.index++, 0, i), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || _(e) && e.contains(this.lock.parentNode));
  }
}
function hm(n, e) {
  let t = e, r = t.children.length, i = [], s = n.childCount, o = /* @__PURE__ */ new Map(), l = [];
  e: for (; s > 0; ) {
    let a;
    for (; ; )
      if (r) {
        let u = t.children[r - 1];
        if (u instanceof Gt)
          i.push(r - 1), t = u, r = u.children.length;
        else {
          a = u, r--;
          break;
        }
      } else {
        if (t == e)
          break e;
        r = i.pop(), t = t.parent;
      }
    let c = a.node;
    if (c) {
      if (c != n.child(s - 1))
        break;
      --s, o.set(a, s), l.push(a);
    }
  }
  return { index: s, matched: o, matches: l.reverse() };
}
function pm(n, e) {
  return n.type.side - e.type.side;
}
function mm(n, e, t, r) {
  let i = e.locals(n), s = 0;
  if (i.length == 0) {
    for (let c = 0; c < n.childCount; c++) {
      let u = n.child(c);
      r(u, i, e.forChild(s, u), c), s += u.nodeSize;
    }
    return;
  }
  let o = 0, l = [], a = null;
  for (let c = 0; ; ) {
    let u, d;
    for (; o < i.length && i[o].to == s; ) {
      let y = i[o++];
      y.widget && (u ? (d || (d = [u])).push(y) : u = y);
    }
    if (u)
      if (d) {
        d.sort(pm);
        for (let y = 0; y < d.length; y++)
          t(d[y], c, !!a);
      } else
        t(u, c, !!a);
    let f, h;
    if (a)
      h = -1, f = a, a = null;
    else if (c < n.childCount)
      h = c, f = n.child(c++);
    else
      break;
    for (let y = 0; y < l.length; y++)
      l[y].to <= s && l.splice(y--, 1);
    for (; o < i.length && i[o].from <= s && i[o].to > s; )
      l.push(i[o++]);
    let m = s + f.nodeSize;
    if (f.isText) {
      let y = m;
      o < i.length && i[o].from < y && (y = i[o].from);
      for (let b = 0; b < l.length; b++)
        l[b].to < y && (y = l[b].to);
      y < m && (a = f.cut(y - s), f = f.cut(0, y - s), m = y, h = -1);
    } else
      for (; o < i.length && i[o].to < m; )
        o++;
    let g = f.isInline && !f.isLeaf ? l.filter((y) => !y.inline) : l.slice();
    r(f, g, e.forChild(s, f), h), s = m;
  }
}
function gm(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function ym(n, e, t, r) {
  for (let i = 0, s = 0; i < n.childCount && s <= r; ) {
    let o = n.child(i++), l = s;
    if (s += o.nodeSize, !o.isText)
      continue;
    let a = o.text;
    for (; i < n.childCount; ) {
      let c = n.child(i++);
      if (s += c.nodeSize, !c.isText)
        break;
      a += c.text;
    }
    if (s >= t) {
      if (s >= r && a.slice(r - e.length - l, r - l) == e)
        return r - e.length;
      let c = l < r ? a.lastIndexOf(e, r - l - 1) : -1;
      if (c >= 0 && c + e.length + l >= t)
        return l + c;
      if (t == r && a.length >= r + e.length - l && a.slice(r - l, r - l + e.length) == e)
        return r;
    }
  }
  return -1;
}
function qo(n, e, t, r, i) {
  let s = [];
  for (let o = 0, l = 0; o < n.length; o++) {
    let a = n[o], c = l, u = l += a.size;
    c >= t || u <= e ? s.push(a) : (c < e && s.push(a.slice(0, e - c, r)), i && (s.push(i), i = void 0), u > t && s.push(a.slice(t - c, a.size, r)));
  }
  return s;
}
function Go(n, e) {
  let { $anchor: t, $head: r } = n.selection, i = e > 0 ? t.max(r) : t.min(r), s = i.parent.inlineContent ? i.depth ? n.doc.resolve(e > 0 ? i.after() : i.before()) : null : i;
  return s && H.findFrom(s, e);
}
function _t(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function uc(n, e, t) {
  let r = n.state.selection;
  if (r instanceof P)
    if (t.indexOf("s") > -1) {
      let { $head: i } = r, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter;
      if (!s || s.isText || !s.isLeaf)
        return !1;
      let o = n.state.doc.resolve(i.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return _t(n, new P(r.$anchor, o));
    } else if (r.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let i = Go(n.state, e);
        return i && i instanceof D ? _t(n, i) : !1;
      } else if (!Ze || t.indexOf("m") < 0) {
        let i = r.$head, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter, o;
        if (!s || s.isText)
          return !1;
        let l = e < 0 ? i.pos - s.nodeSize : i.pos;
        return s.isAtom || (o = n.docView.descAt(l)) && !o.contentDOM ? D.isSelectable(s) ? _t(n, new D(e < 0 ? n.state.doc.resolve(i.pos - s.nodeSize) : i)) : _t(n, new P(n.state.doc.resolve(e < 0 ? l : l + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (r instanceof D && r.node.isInline)
      return _t(n, new P(e > 0 ? r.$to : r.$from));
    {
      let i = Go(n.state, e);
      return i ? _t(n, i) : !1;
    }
  }
}
function wr(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : _(n) && n.contentEditable == "false";
}
function In(n, e) {
  return e < 0 ? bm(n) : km(n);
}
function bm(n) {
  let e = n.domSel.readRange(), t = e.focusNode, r = e.focusOffset;
  if (!t)
    return;
  let i, s, o = !1;
  for (it && _(t) && r < Ce(t) && wr(t.childNodes[r], -1) && (o = !0); ; )
    if (r > 0) {
      if (!_(t))
        break;
      let l = t.childNodes[r - 1];
      if (wr(l, -1))
        i = t, s = --r;
      else if (be(l))
        t = l, r = t.nodeValue.length;
      else
        break;
    } else {
      if (Rd(t))
        break;
      {
        let l = t.previousSibling;
        for (; l && wr(l, -1); )
          i = t.parentNode, s = Be(l), l = l.previousSibling;
        if (l)
          t = l, r = Ce(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          r = 0;
        }
      }
    }
  o ? Jo(n, t, r) : i && Jo(n, i, s);
}
function km(n) {
  let e = n.domSel.readRange(), t = e.focusNode, r = e.focusOffset;
  if (!t)
    return;
  let i = Ce(t), s, o;
  for (; ; )
    if (r < i) {
      if (!_(t))
        break;
      let l = t.childNodes[r];
      if (wr(l, 1))
        s = t, o = ++r;
      else
        break;
    } else {
      if (Rd(t))
        break;
      {
        let l = t.nextSibling;
        for (; l && wr(l, 1); )
          s = l.parentNode, o = Be(l) + 1, l = l.nextSibling;
        if (l)
          t = l, r = 0, i = Ce(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          r = i = 0;
        }
      }
    }
  s && Jo(n, s, o);
}
function Rd(n) {
  for (let e = n; e; e = e.parentNode) {
    let t = e.pmViewDesc;
    if (t)
      return t.node ? t.node.isBlock : !1;
  }
  return !1;
}
function Jo(n, e, t) {
  if (!be(e)) {
    let o, l;
    (l = Al(e, t)) ? (e = l, t = 0) : (o = El(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let r = n.domSelection(), i = n.domSel.readRange();
  if (!r)
    return;
  Cs(i) ? r.collapse(e, t) : r.extend && (r.collapse(i.anchorNode, i.anchorOffset), r.extend(e, t)), n.domSel.ignore();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && n.domSel.sync();
  }, 50);
}
function dc(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(Ve || yd) && t.parent.inlineContent) {
    let s = n.coordsAtPos(e);
    if (e > t.start()) {
      let o = n.coordsAtPos(e - 1), l = (o.top + o.bottom) / 2;
      if (l > s.top && l < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left < s.left ? "ltr" : "rtl";
    }
    if (e < t.end()) {
      let o = n.coordsAtPos(e + 1), l = (o.top + o.bottom) / 2;
      if (l > s.top && l < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left > s.left ? "ltr" : "rtl";
    }
  }
  let r = n.dom;
  for (let s = t.depth; s > 0; s--)
    if (t.node(s).isBlock) {
      r = n.nodeDOM(t.before(s)) || r;
      break;
    }
  return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr";
}
function fc(n, e, t) {
  let r = n.state.selection;
  if (r instanceof P && !r.empty || t.indexOf("s") > -1 || Ze && t.indexOf("m") > -1)
    return !1;
  let { $from: i, $to: s } = r;
  if (!i.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = Go(n.state, e);
    if (o && o instanceof D)
      return _t(n, o);
  }
  if (!i.parent.inlineContent) {
    let o = e < 0 ? i : s, l = r instanceof Je ? H.near(o, e) : H.findFrom(o, e);
    return l ? _t(n, l) : !1;
  }
  return !1;
}
function hc(n, e) {
  if (!(n.state.selection instanceof P))
    return !0;
  let { $head: t, $anchor: r, empty: i } = n.state.selection;
  if (!t.sameParent(r))
    return !0;
  if (!i)
    return !1;
  if (n.endOfTextblock(e > 0 ? "forward" : "backward"))
    return !0;
  let s = !t.textOffset && (e < 0 ? t.nodeBefore : t.nodeAfter);
  if (s && !s.isText) {
    let o = n.state.tr;
    return e < 0 ? o.delete(t.pos - s.nodeSize, t.pos) : o.delete(t.pos, t.pos + s.nodeSize), n.dispatch(o), !0;
  }
  return !1;
}
function pc(n, e, t) {
  n.domObserver.stopped(() => e.contentEditable = t);
}
function Sm(n) {
  if (!Ne || n.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode: e, focusOffset: t } = n.domSel.readRange();
  if (e && _(e) && t == 0 && e.firstChild && _(e.firstChild) && e.firstChild.contentEditable == "false") {
    let r = e.firstChild;
    pc(n, r, "true"), setTimeout(() => pc(n, r, "false"), 20);
  }
  return !1;
}
function wm(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function xm(n, e) {
  let t = e.keyCode, r = wm(e);
  if (t == 8 || Ze && t == 72 && r == "c")
    return hc(n, -1) || In(n, -1);
  if (t == 46 && !e.shiftKey || Ze && t == 68 && r == "c")
    return hc(n, 1) || In(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || Ze && t == 66 && r == "c") {
    let i = t == 37 ? dc(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return uc(n, i, r) || In(n, i);
  } else if (t == 39 || Ze && t == 70 && r == "c") {
    let i = t == 39 ? dc(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return uc(n, i, r) || In(n, i);
  } else {
    if (t == 38 || Ze && t == 80 && r == "c")
      return fc(n, -1, r) || In(n, -1);
    if (t == 40 || Ze && t == 78 && r == "c")
      return Sm(n) || fc(n, 1, r) || In(n, 1);
    if (r == (Ze ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function Ol(n, e) {
  n.someProp("transformCopied", (h) => {
    e = h(e, n);
  });
  let t = [], { content: r, openStart: i, openEnd: s } = e;
  for (; i > 1 && s > 1 && r.childCount == 1 && r.firstChild.childCount == 1; ) {
    i--, s--;
    let h = r.firstChild;
    t.push(h.type.name, h.attrs != h.type.defaultAttrs ? h.attrs : null), r = h.content;
  }
  let o = n.someProp("clipboardSerializer") || En.fromSchema(n.state.schema), l = Bd(), a = l.createElement("div");
  a.appendChild(o.serializeFragment(r, { document: l }));
  let c = a.firstChild, u, d = 0;
  for (; c && _(c) && (u = Xo[c.nodeName.toLowerCase()]); ) {
    for (let h = u.length - 1; h >= 0; h--) {
      let m = l.createElement(u[h]);
      for (; a.firstChild; )
        m.appendChild(a.firstChild);
      a.appendChild(m), d++;
    }
    c = a.firstChild;
  }
  c && _(c) && c.setAttribute("data-pm-slice", `${i} ${s}${d ? ` -${d}` : ""} ${JSON.stringify(t)}`);
  let f = n.someProp("clipboardTextSerializer", (h) => h(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: a, text: f, slice: e };
}
function Ld(n, e, t, r, i) {
  let s = i.parent.type.spec.code, o, l;
  if (!t && !e)
    return null;
  let a = !!e && (r || s || !t);
  if (a) {
    if (n.someProp("transformPastedText", (f) => {
      e = f(e, s || r, n);
    }), s)
      return l = new O(x.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (f) => {
        l = f(l, n, !0);
      }), l;
    let d = n.someProp("clipboardTextParser", (f) => f(e, i, r, n));
    if (d)
      l = d;
    else {
      let f = i.marks(), { schema: h } = n.state, m = En.fromSchema(h);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((g) => {
        let y = o.appendChild(document.createElement("p"));
        g && y.appendChild(m.serializeNode(h.text(g, f)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (d) => {
      t = d(t, n);
    }), o = Am(t), Ts && Mm(o);
  let c = o && o.querySelector("[data-pm-slice]"), u = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || "");
  if (u && u[3])
    for (let d = +u[3]; d > 0; d--) {
      let f = o.firstChild;
      for (; f && !_(f); )
        f = f.nextSibling;
      if (!f)
        break;
      o = f;
    }
  if (l || (l = (n.someProp("clipboardParser") || n.someProp("domParser") || qt.fromSchema(n.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(a || u),
    context: i,
    ruleFromNode(f) {
      return f.nodeName == "BR" && !f.nextSibling && f.parentNode && !Cm.test(f.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), u)
    l = vm(mc(l, +u[1], +u[2]), u[4]);
  else if (l = O.maxOpen(Tm(l.content, i), !0), l.openStart || l.openEnd) {
    let d = 0, f = 0;
    for (let h = l.content.firstChild; d < l.openStart && !h.type.spec.isolating; d++, h = h.firstChild)
      ;
    for (let h = l.content.lastChild; f < l.openEnd && !h.type.spec.isolating; f++, h = h.lastChild)
      ;
    l = mc(l, d, f);
  }
  return n.someProp("transformPasted", (d) => {
    l = d(l, n, r);
  }), l;
}
const Cm = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Tm(n, e) {
  if (n.childCount < 2)
    return n;
  for (let t = e.depth; t >= 0; t--) {
    let i = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((l) => {
      if (!o)
        return;
      let a = i.findWrapping(l.type), c;
      if (!a)
        return o = null;
      if (c = o.length && s.length && Id(a, s, l, o[o.length - 1], 0))
        o[o.length - 1] = c;
      else {
        o.length && (o[o.length - 1] = Pd(o[o.length - 1], s.length));
        let u = Dd(l, a);
        o.push(u), i = i.matchType(u.type), s = a;
      }
    }), o)
      return x.from(o);
  }
  return n;
}
function Dd(n, e, t = 0) {
  for (let r = e.length - 1; r >= t; r--)
    n = e[r].create(null, x.from(n));
  return n;
}
function Id(n, e, t, r, i) {
  if (i < n.length && i < e.length && n[i] == e[i]) {
    let s = Id(n, e, t, r.lastChild, i + 1);
    if (s)
      return r.copy(r.content.replaceChild(r.childCount - 1, s));
    if (r.contentMatchAt(r.childCount).matchType(i == n.length - 1 ? t.type : n[i + 1]))
      return r.copy(r.content.append(x.from(Dd(t, n, i + 1))));
  }
}
function Pd(n, e) {
  if (e == 0)
    return n;
  let t = n.content.replaceChild(n.childCount - 1, Pd(n.lastChild, e - 1)), r = n.contentMatchAt(n.childCount).fillBefore(x.empty, !0);
  return n.copy(t.append(r));
}
function Yo(n, e, t, r, i, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, l = o.content;
  return n.childCount > 1 && (s = 0), i < r - 1 && (l = Yo(l, e, t, r, i + 1, s)), i >= t && (l = e < 0 ? o.contentMatchAt(0).fillBefore(l, s <= i).append(l) : l.append(o.contentMatchAt(o.childCount).fillBefore(x.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(l));
}
function mc(n, e, t) {
  return e < n.openStart && (n = new O(Yo(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new O(Yo(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const Xo = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"]
};
function Bd() {
  return document.implementation.createHTMLDocument("title");
}
let sr = null;
function Em(n) {
  let e = window.trustedTypes;
  if (!e)
    return n;
  if (!sr) {
    if (sr = e.defaultPolicy)
      try {
        return sr.createHTML(n);
      } catch {
      }
    sr = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return sr.createHTML(n);
}
function Am(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = Bd(), r = t.body, i = /<([a-z][^>\s]+)/i.exec(n), s = i && i[1].toLowerCase(), o = s && Object.prototype.hasOwnProperty.call(Xo, s) && Xo[s];
  if (o && (n = o.map((l) => "<" + l + ">").join("") + n + o.map((l) => "</" + l + ">").reverse().join("")), r.innerHTML = Em(n), o)
    for (let l = 0; l < o.length; l++)
      r = r.querySelector(o[l]) || r;
  for (let l = 0; l < t.styleSheets.length; l++) {
    let a = t.styleSheets[l];
    for (let c = 0; c < a.rules.length; c++) {
      let u = a.rules[c];
      if (u instanceof CSSStyleRule) {
        let d = r.querySelectorAll(u.selectorText);
        for (let f = 0; f < d.length; f++)
          d[f].style.cssText += u.style.cssText;
      }
    }
  }
  return r;
}
function Mm(n) {
  let e = n.querySelectorAll(Ve ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    r.childNodes.length == 1 && r.textContent == " " && r.parentNode && r.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), r);
  }
}
function vm(n, e) {
  if (!n.size)
    return n;
  let t = n.content.firstChild.type.schema, r;
  try {
    r = JSON.parse(e);
  } catch {
    return n;
  }
  let { content: i, openStart: s, openEnd: o } = n;
  for (let l = r.length - 2; l >= 0; l -= 2) {
    let a = t.nodes[r[l]];
    if (!a || a.hasRequiredAttrs() || !a.createAndFill(null, i))
      break;
    try {
      i = x.from(a.create(r[l + 1], i));
    } catch {
      break;
    }
    s++, o++;
  }
  return new O(i, s, o);
}
class Ue {
  constructor(e, t, r, i) {
    this.anchorNode = e, this.anchorOffset = t, this.focusNode = r, this.focusOffset = i;
  }
  static from(e) {
    return e instanceof Ue ? e : new Ue(e.anchorNode, e.anchorOffset, e.focusNode, e.focusOffset);
  }
  eq(e) {
    return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
  }
}
Ue.null = new Ue(null, 0, null, 0);
class Om {
  constructor(e) {
    this.view = e, this.range = Ue.null, this.active = !1, this.synced = !1, this.suppress = !1, this.currentDocument = null, this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  ensureListener() {
    let e = this.view.dom.ownerDocument;
    e != this.currentDocument && (this.currentDocument && this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = e, e.addEventListener("selectionchange", this.onSelectionChange));
  }
  destroy() {
    this.currentDocument && (this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = null), this.active = !1, this.range = Ue.null;
  }
  suppressChanges() {
    this.suppress = !0, setTimeout(() => this.suppress = !1, 50);
  }
  onSelectionChange() {
    if (this.suppress && this.view.hasFocus())
      return this.sync();
    this.read() && this.view.domObserver.flush(!1);
  }
  // Reads the active range from the DOM, if any.
  readRange() {
    let { view: e } = this, t = e.dom.isConnected !== !1 && e.domSelection();
    return t ? Ne && e.root.nodeType === 11 && Kp(e.dom.ownerDocument) == e.dom ? Ue.from(Nm(e, t) || t) : Ue.from(t) : Ue.null;
  }
  read() {
    this.ensureListener();
    let e = Hd(this.view);
    return e ? this.range.eq(e) && this.active && this.synced ? !1 : (this.active = !0, this.range = e, this.synced = !1, !0) : (this.active = !1, this.range = Ue.null, !1);
  }
  // Sync the DOM selection to the state selection
  sync(e = !1) {
    let { view: t } = this;
    t.docView && (this.ensureListener(), t.domObserver.stopped(() => {
      Pm(t, t.state.selection);
      let r = t.state.selection;
      if (t.input.mouseSelecting || zd(t)) {
        let { desc: i, start: s } = Fd(t.docView, r.from, r.to, 0);
        t.cursorWrapper ? Im(t) : i instanceof vd && i.spec.setSelection ? i.spec.setSelection(r.anchor - s, r.head - s, t.root) : Rm(t, e, i, s), this.synced = this.active = !0;
      }
      r.visible == t.dom.classList.contains("ProseMirror-hideselection") && (r.visible ? t.dom.classList.remove("ProseMirror-hideselection") : (t.dom.classList.add("ProseMirror-hideselection"), Dm(t))), this.range = this.readRange();
    }));
  }
  ignore(e = this.readRange()) {
    this.range = Ue.from(e), this.synced = !0;
  }
  // Called when the editor is blurred
  deactivate() {
    this.range = Ue.null, this.active = this.synced = !1;
  }
}
function _d(n, e) {
  if (!e.getComposedRanges)
    return null;
  let t = e.getComposedRanges(Gp < 19 ? n.root : { shadowRoots: [n.root] });
  return t.length ? t[0] : null;
}
function Nm(n, e) {
  let t = _d(n, e);
  if (t)
    return gc(n, t);
  let r;
  function i(s) {
    s.preventDefault(), s.stopImmediatePropagation(), r = s.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", i, !0), r ? gc(n, r) : null;
}
function gc(n, e) {
  let t = e.startContainer, r = e.startOffset, i = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return kr(o.node, o.offset, i, s) && ([t, r, i, s] = [i, s, t, r]), new Ue(t, r, i, s);
}
function Nl(n, e, t = null) {
  let r = n.state.doc;
  if (!e.focusNode)
    return null;
  let i = n.docView.nearestDesc(e.focusNode), s = i && i.size == 0, o = n.docView.posFromDOM(e.focusNode, e.focusOffset, 1);
  if (o < 0)
    return null;
  let l = r.resolve(o), a, c;
  if (Cs(e)) {
    for (a = o; i && !i.node; )
      i = i.parent;
    if (i && i.node.isAtom && D.isSelectable(i.node) && i.parent && !(i.node.isInline && Up(e.focusNode, e.focusOffset, i.dom))) {
      let d = i.posBefore;
      c = new D(o == d ? l : r.resolve(d));
    } else if (it && t == "key" && o > n.state.selection.to && _(e.focusNode) && e.focusOffset == e.focusNode.childNodes.length && i && i.posAtStart > n.state.selection.to)
      for (let d = e.focusNode; ; d = d.parentNode) {
        if (getComputedStyle(d).overflow != "visible") {
          c = H.findFrom(r.resolve(i.posAtStart), 1);
          break;
        }
        if (d == i.dom || d.nextSibling || !d.parentNode || !_(d.parentNode))
          break;
      }
  } else {
    if (e instanceof n.dom.ownerDocument.defaultView.Selection && e.rangeCount > 1) {
      let d = o, f = o;
      for (let h = 0; h < e.rangeCount; h++) {
        let m = e.getRangeAt(h);
        d = Math.min(d, n.docView.posFromDOM(m.startContainer, m.startOffset, 1)), f = Math.max(f, n.docView.posFromDOM(m.endContainer, m.endOffset, -1));
      }
      if (d < 0)
        return null;
      [a, o] = f == n.state.selection.anchor ? [f, d] : [d, f], l = r.resolve(o);
    } else
      a = n.docView.posFromDOM(e.anchorNode, e.anchorOffset, 1);
    if (a < 0)
      return null;
  }
  let u = r.resolve(a);
  if (!c) {
    let d = t == "pointer" || n.state.selection.head < l.pos && !s ? 1 : -1;
    c = Gn(n, u, l, d);
  }
  return c;
}
function zd(n) {
  return n.editable ? n.hasFocus() : $d(n, n.domSel.readRange()) && (!document.activeElement || document.activeElement.contains(n.dom));
}
function Rm(n, e, t, r) {
  let i = n.state.selection, { anchor: s, head: o } = i, l, a;
  yc && !(i instanceof P) && (i.$from.parent.inlineContent || (l = bc(n, i.from)), !i.empty && !i.$from.parent.inlineContent && (a = bc(n, i.to)));
  let c = t.domFromPos(s - r, s > r ? -1 : 1), u = o == s ? c : t.domFromPos(o - r, o > r ? -1 : 1);
  Lm(s, o, c, u, n, e), yc && (l && kc(l), a && kc(a));
}
function Fd(n, e, t, r = 0) {
  for (let i = 0, s = r; i < n.children.length; i++) {
    let o = n.children[i], l = s + o.size;
    if (e > s && t < l)
      return Fd(o, e, t, s + o.border);
    s = l;
  }
  return { desc: n, start: r };
}
function Lm(n, e, t, r, i, s) {
  let o = !1;
  if ((it || Ne) && n == e) {
    let { node: u, offset: d } = t;
    if (be(u)) {
      if (o = !!(d && u.nodeValue[d - 1] == `
`), o && d == u.nodeValue.length)
        for (let f = u, h; f; f = f.parentNode) {
          if (h = f.nextSibling) {
            h.nodeName == "BR" && (t = r = { node: h.parentNode, offset: Be(h) + 1 });
            break;
          }
          let m = f.pmViewDesc;
          if (m && m.node && m.node.isBlock)
            break;
        }
    } else {
      let f = u.childNodes[d - 1];
      o = f && (f.nodeName == "BR" || f.contentEditable == "false");
    }
  }
  let l = i.domSel.readRange();
  if (it && l.focusNode && l.focusNode != r.node && _(l.focusNode)) {
    let u = l.focusNode.childNodes[l.focusOffset];
    u && u.contentEditable == "false" && (s = !0);
  }
  if (!(s || o && Ne) && kr(t.node, t.offset, l.anchorNode, l.anchorOffset) && kr(r.node, r.offset, l.focusNode, l.focusOffset))
    return;
  let a = i.domSelection(), c = i.input.mouseSelecting;
  if (c && c.affinity && n == e && c.pos == n) {
    let { affinity: u } = c, { node: d, offset: f } = r, h, m = 0;
    if (be(d) && (u > 0 ? f < Ce(d) : f > 0) ? (h = d, m = f + u) : (h = (u > 0 ? Al : El)(d, f), h && (m = u > 0 ? 1 : h.nodeValue.length - 1)), h) {
      a.collapse(h, m), a.modify("move", u > 0 ? "backward" : "forward", "lineboundary");
      let { focusNode: g, focusOffset: y } = a;
      if (Ne && i.root.nodeType == 11) {
        let b = _d(i, a);
        b && (g = b.startContainer, y = b.startOffset);
      }
      if (kr(d, f, g, y))
        return;
    }
  }
  md(a, {
    focusNode: r.node,
    focusOffset: r.offset,
    anchorNode: t.node,
    anchorOffset: t.offset
  });
}
const yc = Ne || Ve && gd < 63;
function bc(n, e) {
  let { node: t, offset: r } = n.docView.domFromPos(e, 0), i = r < t.childNodes.length ? t.childNodes[r] : null, s = r ? t.childNodes[r - 1] : null;
  if (Ne && i && i.contentEditable == "false")
    return co(i);
  if ((!i || i.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (i)
      return co(i);
    if (s)
      return co(s);
  }
}
function co(n) {
  return n.contentEditable = "true", Ne && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function kc(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function Dm(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSel.readRange(), r = t.anchorNode, i = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != r || t.anchorOffset != i) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!zd(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Im(n) {
  let e = n.domSelection();
  if (!e)
    return;
  let t = n.cursorWrapper.dom;
  t.nodeName == "IMG" ? e.collapse(t.parentNode, Be(t) + 1) : e.collapse(t, 0);
}
function Pm(n, e) {
  if (e instanceof D) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (Sc(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    Sc(n);
}
function Sc(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function Gn(n, e, t, r) {
  let i = n.someProp("createSelectionBetween", (s) => s(n, e, t)) || P.between(e, t, r);
  return n.someProp("adjustSelectionFromDOM", (s) => {
    i = s(n, i);
  }), i;
}
function Hd(n) {
  if (n.editable && !n.hasFocus())
    return null;
  let e = n.domSel.readRange();
  return e && $d(n, e) ? e : null;
}
function $d(n, e) {
  if (!e.anchorNode)
    return !1;
  try {
    return Kn(n.dom, e.anchorNode) && (n.editable || Kn(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
const Re = {}, We = {}, Bm = { touchstart: !0, touchmove: !0, touchend: !0, touchcancel: !0 };
class _m {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.activeTouch = null, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = 0, this.compositionID = 1, this.mouseSelecting = null, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function zm(n) {
  for (let e in Re) {
    let t = Re[e];
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (r) => {
      if (!Hm(n, r))
        return;
      let { type: i } = r;
      Ne && (i == "keydown" || i == "keypress") && r.key == "Enter" && n.input.compositionEndedAt > Date.now() - 200 || (n.input.composing && (r.type == "keydown" || r.type == "beforeinput") && r.isComposing === !1 && Ud(n, !0), !Rl(n, r) && (n.editable || !(r.type in We)) && t(n, r));
    }, Bm[e] ? { passive: !0 } : void 0);
  }
  Ne && n.dom.addEventListener("input", () => null), Qo(n);
}
function Es(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function Fm(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers)
    n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function Qo(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e)
      n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (r) => Rl(n, r));
  });
}
function Rl(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let r = t[e.type];
    return r ? r(n, e) || e.defaultPrevented : !1;
  });
}
function Hm(n, e) {
  if (!e.bubbles)
    return !0;
  if (e.defaultPrevented)
    return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode)
    if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e))
      return !1;
  return !0;
}
function $m(n, e) {
  !Rl(n, e) && Re[e.type] && (n.editable || !(e.type in We)) && Re[e.type](n, e);
}
function Ht(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = jp(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (r) => r(n, e)));
}
We.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(Rt && Ve && t.keyCode == 13)) {
    if (qn && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let r = Date.now();
      n.input.lastIOSEnter = r, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == r && (Ht(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
      return;
    }
    t.keyCode != 229 && n.domObserver.forceFlush(!0), Ht(n, t) || xm(n, t) ? t.preventDefault() : Es(n, "key");
  }
};
We.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
We.keypress = (n, e) => {
  let t = e;
  if (!t.charCode || t.ctrlKey && !t.altKey || Ze && t.metaKey)
    return;
  if (n.someProp("handleKeyPress", (i) => i(n, t))) {
    t.preventDefault();
    return;
  }
  let r = n.state.selection;
  if (!(r instanceof P) || !r.$from.sameParent(r.$to)) {
    let i = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(i).scrollIntoView();
    !/[\r\n]/.test(i) && !n.someProp("handleTextInput", (o) => o(n, r.$from.pos, r.$to.pos, i, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function Ir(n) {
  return { left: n.clientX, top: n.clientY };
}
function Vm(n) {
  if (n.touches.length != 1)
    return null;
  let e = n.touches[0];
  return { left: e.clientX, top: e.clientY };
}
function Ll(n, e, t, r, i) {
  if (r == -1)
    return !1;
  let s = n.state.doc.resolve(r);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (l) => o > s.depth ? l(n, t, s.nodeAfter, s.before(o), i, !0) : l(n, t, s.node(o), s.before(o), i, !1)))
      return !0;
  return !1;
}
function Vd(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e))
    return;
  let r = n.state.tr.setSelection(e);
  r.setMeta("pointer", !0), n.dispatch(r);
}
function Wm(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.doc.resolve(e), r = t.nodeAfter;
  return r && r.isAtom && D.isSelectable(r) ? (Vd(n, new D(t)), !0) : !1;
}
function Um(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.selection, r, i;
  t instanceof D && (r = t.node);
  let s = n.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let l = o > s.depth ? s.nodeAfter : s.node(o);
    if (D.isSelectable(l)) {
      r && t.$from.depth > 0 && o >= t.$from.depth && s.before(t.$from.depth + 1) == t.$from.pos ? i = s.before(t.$from.depth) : i = s.before(o);
      break;
    }
  }
  return i != null ? (Vd(n, D.create(n.state.doc, i)), !0) : !1;
}
function Wd(n, e, t, r, i) {
  return Ll(n, "handleClickOn", e, t, r) || n.someProp("handleClick", (s) => s(n, e, r)) || (i ? Um(n, t) : Wm(n, t));
}
function jm(n, e, t, r) {
  return Ll(n, "handleDoubleClickOn", e, t, r) || n.someProp("handleDoubleClick", (i) => i(n, e, r));
}
function Km(n, e, t, r) {
  return Ll(n, "handleTripleClickOn", e, t, r) || n.someProp("handleTripleClick", (i) => i(n, e, r));
}
function wc(n, e, t) {
  if (e == -1)
    return n.inlineContent ? P.create(n, 0, n.content.size) : null;
  let r = n.resolve(e);
  for (let i = r.depth + 1; i > 0; i--) {
    let s = i > r.depth ? r.nodeAfter : r.node(i), o = r.before(i);
    if (s.inlineContent)
      return P.create(n, o + 1, o + 1 + s.content.size);
    if (t && D.isSelectable(s))
      return D.create(n, o);
  }
  return null;
}
let Zo = /[\w_\u00a1-\uffff]+/g;
try {
  Zo = new RegExp("[\\p{L}\\p{N}_]+", "gu");
} catch {
}
function xc(n, e) {
  let t = n.resolve(e), r = t.node();
  if (!r.inlineContent)
    return null;
  let i = "", s = e, o = e;
  for (let g = t.indexAfter(), y = !1; g > 0; g--) {
    let b = r.child(g - 1);
    if (!b.text)
      break;
    let E = s == e ? e - t.posAtIndex(g - 1) : b.text.length, C = E;
    for (; C > 0; C--)
      if (/\S/.test(b.text[C - 1]))
        y = !0;
      else if (y)
        break;
    if (i = b.text.slice(C, E) + i, s -= E - C, C || s < e - 50)
      break;
  }
  for (let g = t.index(), y = !1; g < r.childCount; g++) {
    let b = r.child(g);
    if (!b.text)
      break;
    let E = o == e ? e - t.posAtIndex(g) : 0, C = E;
    for (; C < b.text.length; C++)
      if (/\S/.test(b.text[C]))
        y = !0;
      else if (y)
        break;
    if (i += b.text.slice(E, C), o += C - E, C < b.text.length || o > e + 50)
      break;
  }
  let l = s, a = o;
  if (Intl.Segmenter) {
    for (let g of new Intl.Segmenter(void 0, { granularity: "word" }).segment(i))
      if (g.isWordLike) {
        let y = g.index + s, b = y + g.segment.length;
        if (b < e)
          l = b;
        else if (y > e) {
          a = y;
          break;
        } else
          return P.create(n, y, b);
      }
  } else {
    Zo.lastIndex = 0;
    for (let g; g = Zo.exec(i); ) {
      let y = g.index + s, b = y + g[0].length;
      if (b < e)
        l = b;
      else if (y > e) {
        a = y;
        break;
      } else
        return P.create(n, y, b);
    }
  }
  let c = i.slice(l - s, e - s), u = i.slice(e - s, a - s), d = /\S*$/.exec(c)[0].length, f = /^\S*/.exec(u)[0].length;
  if (d || f)
    return P.create(n, e - d, e + f);
  let h = /\s*$/.exec(c)[0].length, m = /^\s*/.exec(u)[0].length;
  return P.create(n, e - h, e + m);
}
const qm = Ze ? "metaKey" : "ctrlKey";
Re.mousedown = (n, e) => {
  let t = e, r = Date.now(), i = Ir(t);
  if (n.input.shiftKey = t.shiftKey, wn(n), n.input.lastTouch > r - 300) {
    let a = n.input.activeTouch;
    if (n.input.activeTouch = null, a && a.start > r - 400 && Math.max(Math.abs(a.left - i.left), Math.abs(a.top - i.top)) < 10) {
      let c = n.posAtCoords(i);
      c != null && Wd(n, c.pos, c.inside, t, !1) && t.preventDefault();
    }
    return;
  }
  let o = (typeof t.detail == "number" ? t.detail : 1) >= 3 ? "tripleClick" : t.detail == 2 ? "doubleClick" : "singleClick";
  n.input.mouseDown && n.input.mouseDown.done();
  let l = n.posAtCoords(i);
  if (l)
    if (t.button == 0) {
      if (!n.hasFocus()) {
        Sd(n.dom);
        let c = n.root.activeElement;
        c && !c.contains(n.dom) && c.blur();
      }
      (n.input.mouseDown = new Gm(n, l, t, o)).mightDrag || t.preventDefault();
    } else
      Es(n, "pointer");
};
class Gm {
  constructor(e, t, r, i) {
    var s;
    this.view = e, this.startPos = t, this.event = r, this.type = i, this.didMove = !1, this.lastPos = -1, this.anchorRange = null, this.startDoc = e.state.doc, this.selectNode = !!r[qm], this.extend = r.shiftKey, this.anchorDoc = this.startDoc;
    let o = Cc(e);
    if (this.extend) {
      let l = e.state.selection;
      this.anchorRange = l instanceof D ? { from: l.from, to: l.to } : { from: l.anchor, to: l.anchor };
      let a = l instanceof D ? e.nodeDOM(l.from).getBoundingClientRect() : e.coordsAtPos(l.anchor);
      this.anchorOffset = {
        x: (a.left + a.right) / 2 - o.x,
        y: (a.top + a.bottom) / 2 - o.y
      };
    } else
      this.anchorOffset = { x: r.clientX - o.x, y: r.clientY - o.y };
    if (i == "singleClick") {
      let { selection: l } = e.state, a, c, u = !1;
      if (l instanceof D && l.from <= t.pos && l.to >= t.pos)
        c = l.from, a = l.node, u = !0;
      else if (t.inside > -1)
        a = e.state.doc.nodeAt(t.inside), c = t.inside;
      else {
        let d = e.state.doc.resolve(t.pos);
        a = d.parent, c = d.depth ? d.before() : -1;
      }
      if (u || c > -1 && a.type.spec.draggable && a.type.spec.selectable !== !1) {
        let d = (s = e.docView.descAt(c)) === null || s === void 0 ? void 0 : s.nodeDOM;
        this.mightDrag = {
          node: a,
          elt: d,
          pos: c,
          addAttr: !1
        }, d && !d.draggable && (this.mightDrag.addAttr = !0, e.domObserver.stopped(() => d.draggable = !0));
      } else
        this.mightDrag = Jm(e, r);
    } else
      this.mightDrag = !1;
    e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this)), this.mightDrag || this.select(this.startPos);
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null), typeof this.mightDrag == "object" && this.mightDrag.addAttr && this.view.domObserver.stopped(() => this.mightDrag.elt.removeAttribute("draggable"));
  }
  maybeRunHandler(e, t) {
    return !!(this.type == "singleClick" ? Wd : this.type == "doubleClick" ? jm : Km)(this.view, e.pos, e.inside, t, this.selectNode);
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target))
      return;
    let t = this.startPos;
    if (this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Ir(e))), !t)
      return;
    let r = !1;
    this.didMove || (r = this.maybeRunHandler(t, e)), !r && this.lastPos < 0 && this.select(t), e.preventDefault();
  }
  move(e) {
    if (e.buttons == 0) {
      this.done();
      return;
    }
    if (!this.didMove && (Math.abs(this.event.x - e.clientX) > 8 || Math.abs(this.event.y - e.clientY) > 8) && (this.didMove = !0, this.mightDrag = !1), !this.mightDrag) {
      let t = this.view.posAtCoords(Ir(e));
      t && this.select(t);
    }
    e.preventDefault();
  }
  select(e) {
    if (e.pos == this.lastPos)
      return;
    let t = this.lastPos < 0;
    t || (this.didMove = !0), this.lastPos = e.pos;
    let { view: r } = this, { doc: i } = r.state, s = this.type == "singleClick" ? Tc(r, i, e) : this.type == "doubleClick" ? xc(i, e.pos) : wc(i, e.inside, t);
    s && (t && !this.extend ? this.anchorRange = s : (!t || this.extend) && (i.eq(this.anchorDoc) || this.restoreAnchor(), this.anchorRange && this.anchorRange.from < s.from ? s = Gn(r, i.resolve(this.anchorRange.from), i.resolve(s.to)) : this.anchorRange && this.anchorRange.to > s.to && (s = Gn(r, i.resolve(this.anchorRange.to), i.resolve(s.from)))), (t || !s.eq(r.state.selection)) && (r.input.mouseSelecting = e, r.dispatch(r.state.tr.setSelection(s).setMeta("pointer", !0).scrollIntoView()), r.input.mouseSelecting = null));
  }
  restoreAnchor() {
    let e = this.anchorRange;
    if (!e)
      return;
    let t = this.anchorDoc, r = this.view.state.doc, i = t.content.findDiffStart(r.content), s;
    if (!(i != null && i >= e.to)) if ((s = t.content.findDiffEnd(r.content)) && s.a <= e.from) {
      let o = r.content.size - t.content.size;
      this.anchorRange = { from: e.from + o, to: e.to + o };
    } else {
      let o = Cc(this.view), l = this.view.posAtCoords({ left: this.anchorOffset.x + o.x, top: this.anchorOffset.y + o.y });
      l ? this.anchorRange = this.type == "singleClick" ? Tc(this.view, r, l) : this.type == "doubleClick" ? xc(r, l.pos) : wc(r, l.inside, !1) : this.anchorRange = null;
    }
    this.anchorDoc = r;
  }
}
function Cc(n) {
  let e = n.dom.getBoundingClientRect();
  return { x: e.left - n.dom.scrollLeft, y: e.top - n.dom.scrollTop };
}
function Tc(n, e, t) {
  if (t.inside > -1) {
    let i = e.nodeAt(t.inside);
    if (i.isAtom && D.isSelectable(i))
      return D.create(e, t.inside);
  }
  let r = e.resolve(t.pos);
  return Gn(n, r, r, t.affinity);
}
function Jm(n, e) {
  let { selection: t } = n.state;
  if (t.empty)
    return !1;
  let r = n.domSelection();
  if (!r || r.rangeCount == 0)
    return !0;
  let i = r.getRangeAt(0).getClientRects();
  for (let s = 0; s < i.length; s++) {
    let o = i[s];
    if (o.left <= e.clientX && o.right >= e.clientX && o.top <= e.clientY && o.bottom >= e.clientY)
      return !0;
  }
  return !1;
}
Re.touchstart = (n, e) => {
  n.input.lastTouch = Date.now(), wn(n), Es(n, "pointer");
  let t = Vm(e);
  t && (n.input.activeTouch = Object.assign({ start: Date.now() }, t));
};
Re.touchmove = (n) => {
  n.input.lastTouch = Date.now(), Es(n, "pointer");
};
Re.touchend = (n) => {
  n.input.lastTouch = Date.now();
};
Re.touchcancel = (n) => {
  n.input.lastTouch = Date.now(), n.input.activeTouch = null;
};
Re.contextmenu = (n) => wn(n);
const Ym = Rt ? 5e3 : -1;
We.compositionstart = We.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof P && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((r) => r.type.spec.inclusive === !1) || Ve && yd && Xm(n)))
      n.markCursor = n.state.storedMarks || t.marks(), wn(n, !0), n.markCursor = null;
    else if (wn(n, !e.selection.empty), it && n.domSel.active && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length)
      for (let { focusNode: r, focusOffset: i } = n.domSel.range; r && _(r) && i != 0; ) {
        let s = i < 0 ? r.lastChild : r.childNodes[i - 1];
        if (!s)
          break;
        if (be(s)) {
          let o = n.domSelection();
          o && o.collapse(s, s.nodeValue.length);
          break;
        } else
          r = s, i = -1;
      }
    n.input.composing = !0;
  }
  jd(n, Ym);
};
function Xm(n) {
  let { focusNode: e, focusOffset: t } = n.domSel.range;
  if (!e || !_(e) || t >= e.childNodes.length)
    return !1;
  let r = e.childNodes[t];
  return _(r) && r.contentEditable == "false";
}
We.compositionend = (n, e) => {
  n.composing && Ud(n);
};
function Ud(n, e = !1) {
  n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, e ? wn(n) : jd(n, 20);
}
function jd(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => wn(n), e));
}
function Kd(n) {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now());
  for (let e; e = n.input.compositionNodes.pop(); )
    e.markParentDamage();
}
function Qm(n) {
  let e = n.domSel.range;
  if (!n.domSel.active || !e.focusNode)
    return null;
  let t = El(e.focusNode, e.focusOffset), r = Al(e.focusNode, e.focusOffset);
  if (t && r && t != r) {
    let i = r.pmViewDesc, s = n.domObserver.lastChangedTextNode;
    if (t == s || r == s)
      return s;
    if (!i || !i.isText(r.nodeValue))
      return r;
    if (n.input.compositionNode == r) {
      let o = t.pmViewDesc;
      if (!(!o || !o.isText(t.nodeValue)))
        return r;
    }
  }
  return t || r;
}
function wn(n, e = !1) {
  if (!(Rt && n.domObserver.flushingSoon >= 0) && (n.domObserver.forceFlush(), Kd(n), e || n.docView && n.docView.damage)) {
    let t = Nl(n, n.domSel.readRange()), r = n.state.selection;
    t && !t.eq(r) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state);
  }
}
function Zm(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let r = getSelection(), i = document.createRange();
  i.selectNodeContents(e), n.dom.blur(), r.removeAllRanges(), r.addRange(i), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const Pr = qn && Jp < 604;
Re.copy = We.cut = (n, e) => {
  let t = e, r = n.state.selection, i = t.type == "cut";
  if (r.empty)
    return;
  let s = Pr ? null : t.clipboardData, o = r.content(), { dom: l, text: a } = Ol(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", l.innerHTML), s.setData("text/plain", a)) : Zm(n, l), i && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function eg(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function tg(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, r = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
  let i = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), r.parentNode && r.parentNode.removeChild(r), t ? Br(n, r.value, null, i, e) : Br(n, r.textContent, r.innerHTML, i, e);
  }, 50);
}
function Br(n, e, t, r, i) {
  let s = Ld(n, e, t, r, n.state.selection.$from);
  if (n.someProp("handlePaste", (a) => a(n, i, s || O.empty)))
    return !0;
  if (!s)
    return !1;
  let o = eg(s), l = o ? n.state.tr.replaceSelectionWith(o, r) : n.state.tr.replaceSelection(s);
  return n.dispatch(l.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function qd(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e)
    return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
We.paste = (n, e) => {
  let t = e;
  if (n.composing && !Rt)
    return;
  let r = Pr ? null : t.clipboardData, i = n.input.shiftKey && n.input.lastKeyCode != 45;
  r && Br(n, qd(r), r.getData("text/html"), i, t) ? t.preventDefault() : tg(n, t);
};
class Gd {
  constructor(e, t, r) {
    this.slice = e, this.move = t, this.node = r;
  }
}
const ng = Ze ? "altKey" : "ctrlKey";
function Jd(n, e) {
  let t;
  return n.someProp("dragCopies", (r) => {
    t = t || r(e);
  }), t != null ? !t : !e[ng];
}
Re.dragstart = (n, e) => {
  let t = e, r = n.input.mouseDown;
  if (r && r.done(), !t.dataTransfer)
    return;
  let i = n.state.selection, s = i.empty ? null : n.posAtCoords(Ir(t)), o;
  if (!(s && s.pos >= i.from && s.pos <= (i instanceof D ? i.to - 1 : i.to))) {
    if (r && typeof r.mightDrag == "object")
      o = D.create(n.state.doc, r.mightDrag.pos);
    else if (t.target && _(t.target)) {
      let d = n.docView.nearestDesc(t.target, !0);
      d && d.node.type.spec.draggable && d != n.docView && (o = D.create(n.state.doc, d.posBefore));
    }
  }
  let l = (o || n.state.selection).content(), { dom: a, text: c, slice: u } = Ol(n, l);
  (!t.dataTransfer.files.length || !Ve || gd > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(Pr ? "Text" : "text/html", a.innerHTML), t.dataTransfer.effectAllowed = "copyMove", Pr || t.dataTransfer.setData("text/plain", c), n.dragging = new Gd(u, Jd(n, t), o);
};
Re.dragend = (n) => {
  let e = n.dragging;
  window.setTimeout(() => {
    n.dragging == e && (n.dragging = null);
  }, 50);
};
We.dragover = We.dragenter = (n, e) => e.preventDefault();
We.drop = (n, e) => {
  try {
    rg(n, e, n.dragging);
  } finally {
    n.dragging = null;
  }
};
function rg(n, e, t) {
  if (!e.dataTransfer)
    return;
  let r = n.posAtCoords(Ir(e));
  if (!r)
    return;
  let i = n.state.doc.resolve(r.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (h) => {
    s = h(s, n, !1);
  }) : s = Ld(n, qd(e.dataTransfer), Pr ? null : e.dataTransfer.getData("text/html"), !1, i);
  let o = !!(t && Jd(n, e));
  if (n.someProp("handleDrop", (h) => h(n, e, s || O.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s)
    return;
  e.preventDefault();
  let l = s ? ld(n.state.doc, i.pos, s) : i.pos;
  l == null && (l = i.pos);
  let a = n.state.tr;
  if (o) {
    let { node: h } = t;
    h ? h.replace(a) : a.deleteSelection();
  }
  let c = a.mapping.map(l), u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, d = a.doc;
  if (u ? a.replaceRangeWith(c, c, s.content.firstChild) : a.replaceRange(c, c, s), a.doc.eq(d))
    return;
  let f = a.doc.resolve(c);
  if (u && D.isSelectable(s.content.firstChild) && f.nodeAfter && f.nodeAfter.sameMarkup(s.content.firstChild))
    a.setSelection(new D(f));
  else {
    let h = a.mapping.map(l);
    a.mapping.maps[a.mapping.maps.length - 1].forEach((m, g, y, b) => h = b), a.setSelection(Gn(n, f, a.doc.resolve(h)));
  }
  n.focus(), n.dispatch(a.setMeta("uiEvent", "drop"));
}
Re.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused && (n.domObserver.stopped(() => n.dom.classList.add("ProseMirror-focused")), n.focused = !0, n.domSel.read(), !n.domSel.synced)) {
    let e = n.domSel.range;
    setTimeout(() => {
      let t = n.domSel.readRange();
      t && e.eq(t) && n.domSel.sync();
    }, 20);
  }
};
Re.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stopped(() => n.dom.classList.remove("ProseMirror-focused")), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domSel.deactivate(), n.focused = !1);
};
Re.beforeinput = (n, e) => {
  if (Rt && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: r } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != r || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), Ht(n, "Backspace")))
        return;
      let { $cursor: i } = n.state.selection;
      i && i.pos > 0 && n.dispatch(n.state.tr.delete(i.pos - 1, i.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in We)
  Re[n] = We[n];
function _r(n, e) {
  if (n == e)
    return !0;
  for (let t in n)
    if (n[t] !== e[t])
      return !1;
  for (let t in e)
    if (!(t in n))
      return !1;
  return !0;
}
class el {
  constructor(e) {
    this.frag = e, this.index = 0, this.off = 0;
  }
  nodeAt(e) {
    for (; this.off <= e && this.index < this.frag.childCount; ) {
      let t = this.frag.child(this.index);
      if (this.off == e)
        return t;
      this.off += t.nodeSize, this.index++;
    }
    return null;
  }
}
class _i {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || Jn, this.side = this.spec.side || 0;
  }
  map(e, t, r, i) {
    let { pos: s, deleted: o } = e.mapResult(t.from + i, this.side < 0 ? -1 : 1);
    return o ? null : new _e(s - r, s - r, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof _i && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && _r(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Yt {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Jn;
  }
  map(e, t, r, i) {
    let s = e.map(t.from + i, this.spec.inclusiveStart ? -1 : 1) - r, o = e.map(t.to + i, this.spec.inclusiveEnd ? 1 : -1) - r;
    return s >= o ? null : new _e(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Yt && _r(this.attrs, e.attrs) && _r(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Yt;
  }
  destroy() {
  }
}
class Dl {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Jn;
  }
  map(e, t, r, i) {
    let s = e.mapResult(t.from + i, 1);
    if (s.deleted)
      return null;
    let o = e.mapResult(t.to + i, -1);
    return o.deleted || o.pos <= s.pos ? null : new _e(s.pos - r, o.pos - r, this);
  }
  valid(e, t, r) {
    let i = r.nodeAt(t.from);
    return !!i && !i.isText && t.from + i.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof Dl && _r(this.attrs, e.attrs) && _r(this.spec, e.spec);
  }
  destroy() {
  }
}
class _e {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.from = e, this.to = t, this.type = r;
  }
  /**
  @internal
  */
  copy(e, t) {
    return new _e(e, t, this.type);
  }
  /**
  @internal
  */
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  /**
  @internal
  */
  map(e, t, r) {
    return this.type.map(e, this, t, r);
  }
  /**
  Creates a widget decoration, which is a DOM node that's shown in
  the document at the given position. It is recommended that you
  delay rendering the widget by passing a function that will be
  called when the widget is actually drawn in a view, but you can
  also directly pass a DOM node. `getPos` can be used to find the
  widget's current document position.
  */
  static widget(e, t, r) {
    return new _e(e, e, new _i(t, r));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(e, t, r, i) {
    return new _e(e, t, new Yt(r, i));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(e, t, r, i) {
    return new _e(e, t, new Dl(r, i));
  }
  /**
  The spec provided when creating this decoration. Can be useful
  if you've stored extra information in that object.
  */
  get spec() {
    return this.type.spec;
  }
  /**
  @internal
  */
  get inline() {
    return this.type instanceof Yt;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof _i;
  }
}
const Bn = [], Jn = {};
class ie {
  /**
  @internal
  */
  constructor(e, t) {
    this.local = e.length ? e : Bn, this.children = t.length ? t : Bn;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(e, t) {
    return t.length ? zi(t, e, 0, Jn) : Pe;
  }
  /**
  Find all decorations in this set which touch the given range
  (including decorations that start or end directly at the
  boundaries) and match the given predicate on their spec. When
  `start` and `end` are omitted, all decorations in the set are
  considered. When `predicate` isn't given, all decorations are
  assumed to match.
  */
  find(e, t, r) {
    let i = [];
    return this.findInner(e ?? 0, t ?? 1e9, i, 0, r), i;
  }
  findInner(e, t, r, i, s) {
    for (let o = 0; o < this.local.length; o++) {
      let l = this.local[o];
      if (l.from > t)
        break;
      l.to >= e && (!s || s(l.spec)) && r.push(l.copy(l.from + i, l.to + i));
    }
    for (let o = 0; o < this.children.length && !(this.children[o] >= t); o += 3)
      if (this.children[o + 1] > e) {
        let l = this.children[o] + 1;
        this.children[o + 2].findInner(e - l, t - l, r, i + l, s);
      }
  }
  /**
  Map the set of decorations in response to a change in the
  document.
  */
  map(e, t, r) {
    var i;
    if (this == Pe || e.maps.length == 0)
      return this;
    let s = $e.empty;
    for (let o = e.from; o < e.to; o++)
      s = s.compose(e.maps[o]);
    return this.mapInner(t, 0, 0, { mapping: e, composed: s, onRemove: (i = r == null ? void 0 : r.onRemove) !== null && i !== void 0 ? i : (() => {
    }) });
  }
  /**
  @internal
  */
  mapInner(e, t, r, i) {
    let s;
    if (this.local.length) {
      let o = new el(e.content);
      for (let l = 0; l < this.local.length; l++) {
        let a = this.local[l].map(i.mapping, t, r);
        a && a.type.valid(e, a, o) ? (s || (s = [])).push(a) : i.onRemove && i.onRemove(this.local[l].spec);
      }
    }
    return this.children.length ? ig(this.children, s || [], e, t, r, i) : s ? new ie(s.sort(jt), Bn) : Pe;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(e, t) {
    return t.length ? this == Pe ? ie.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, r) {
    let i, s = 0;
    e.forEach((l, a) => {
      let c = a + r, u;
      if (u = Xd(t, l, c)) {
        for (i || (i = this.children.slice()); s < i.length && i[s] < a; )
          s += 3;
        i[s] == a ? i[s + 2] = i[s + 2].addInner(l, u, c + 1) : i.splice(s, 0, a, a + l.nodeSize, zi(u, l, c + 1, Jn)), s += 3;
      }
    });
    let o = Yd(s ? Qd(t) : t, -r).sort(jt);
    if (o.length) {
      let l = new el(e.content);
      for (let a = 0; a < o.length; a++)
        o[a].type.valid(e, o[a], l) || o.splice(a--, 1);
    }
    return new ie(o.length ? this.local.concat(o).sort(jt) : this.local, i || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(e) {
    return e.length == 0 || this == Pe ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let r = this.children, i = this.local;
    for (let s = 0; s < r.length; s += 3) {
      let o, l = r[s] + t, a = r[s + 1] + t;
      for (let u = 0, d; u < e.length; u++)
        (d = e[u]) && d.from > l && d.to < a && (e[u] = null, (o || (o = [])).push(d));
      if (!o)
        continue;
      r == this.children && (r = this.children.slice());
      let c = r[s + 2].removeInner(o, l + 1);
      c != Pe ? r[s + 2] = c : (r.splice(s, 3), s -= 3);
    }
    if (i.length) {
      for (let s = 0, o; s < e.length; s++)
        if (o = e[s])
          for (let l = 0; l < i.length; l++)
            i[l].eq(o, t) && (i == this.local && (i = this.local.slice()), i.splice(l--, 1));
    }
    return r == this.children && i == this.local ? this : i.length || r.length ? new ie(i, r) : Pe;
  }
  forChild(e, t) {
    if (this == Pe)
      return this;
    if (t.isLeaf)
      return ie.empty;
    let r, i, s = 0, o = this.children.length / 3;
    for (; s < o; ) {
      let c = s + o >>> 1, u = c * 3, d = this.children[u];
      if (d < e)
        s = c + 1;
      else if (d > e)
        o = c;
      else {
        r = this.children[u + 2];
        break;
      }
    }
    let l = e + 1, a = l + t.content.size;
    for (let c = 0; c < this.local.length; c++) {
      let u = this.local[c];
      if (u.from < a && u.to > l && u.type instanceof Yt) {
        let d = Math.max(l, u.from) - l, f = Math.min(a, u.to) - l;
        d < f && (i || (i = [])).push(u.copy(d, f));
      }
    }
    if (i) {
      let c = new ie(i.sort(jt), Bn);
      return r ? new $t([c, r]) : c;
    }
    return r || Pe;
  }
  /**
  @internal
  */
  eq(e) {
    if (this == e)
      return !0;
    if (!(e instanceof ie) || this.local.length != e.local.length || this.children.length != e.children.length)
      return !1;
    for (let t = 0; t < this.local.length; t++)
      if (!this.local[t].eq(e.local[t]))
        return !1;
    for (let t = 0; t < this.children.length; t += 3)
      if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2]))
        return !1;
    return !0;
  }
  /**
  @internal
  */
  locals(e) {
    return Il(this.localsInner(e));
  }
  /**
  @internal
  */
  localsInner(e) {
    if (this == Pe)
      return Bn;
    if (e.inlineContent || !this.local.some(Yt.is))
      return this.local;
    let t = [];
    for (let r = 0; r < this.local.length; r++)
      this.local[r].type instanceof Yt || t.push(this.local[r]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
ie.empty = new ie([], []);
ie.removeOverlap = Il;
const Pe = ie.empty;
class $t {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const r = this.members.map((i) => i.map(e, t, Jn));
    return $t.from(r);
  }
  forChild(e, t) {
    if (t.isLeaf)
      return ie.empty;
    let r = [];
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].forChild(e, t);
      s != Pe && (s instanceof $t ? r = r.concat(s.members) : r.push(s));
    }
    return $t.from(r);
  }
  eq(e) {
    if (!(e instanceof $t) || e.members.length != this.members.length)
      return !1;
    for (let t = 0; t < this.members.length; t++)
      if (!this.members[t].eq(e.members[t]))
        return !1;
    return !0;
  }
  locals(e) {
    let t, r = !0;
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].localsInner(e);
      if (s.length)
        if (!t)
          t = s;
        else {
          r && (t = t.slice(), r = !1);
          for (let o = 0; o < s.length; o++)
            t.push(s[o]);
        }
    }
    return t ? Il(r ? t : t.sort(jt)) : Bn;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(e) {
    switch (e.length) {
      case 0:
        return Pe;
      case 1:
        return e[0];
      default:
        return new $t(e.every((t) => t instanceof ie) ? e : e.reduce((t, r) => t.concat(r instanceof ie ? r : r.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++)
      this.members[t].forEachSet(e);
  }
}
function ig(n, e, t, r, i, s) {
  let o = n.slice(), l = s.composed.ranges;
  for (let c = 0; c < o.length; c += 3) {
    let u = o[c], d = o[c + 1], f = u + i, h = d + i;
    for (let m = 0; m < l.length; ) {
      let g = l[m++], y = l[m++], b = l[m++], E = g + y;
      if (g > h)
        break;
      E >= f ? d = Math.min(d, g <= f ? -2 : -1) : g >= i && b != y && (u += b - y, d > -1 && (d += b - y));
    }
    o[c] = u, o[c + 1] = d;
  }
  let a = !1;
  for (let c = 0; c < o.length; c += 3)
    if (o[c + 1] < 0) {
      if (o[c + 1] == -2) {
        a = !0, o[c + 1] = -1;
        continue;
      }
      let u = s.mapping.map(n[c] + i), d = u - r;
      if (d < 0 || d >= t.content.size) {
        a = !0;
        continue;
      }
      let f = s.mapping.map(n[c + 1] + i, -1), h = f - r, { index: m, offset: g } = t.content.findIndex(d), y = t.maybeChild(m);
      if (y && g == d && g + y.nodeSize == h) {
        let b = o[c + 2].mapInner(y, u + 1, n[c] + i + 1, s);
        b != Pe ? (o[c] = d, o[c + 1] = h, o[c + 2] = b) : (o[c + 1] = -2, a = !0);
      } else
        a = !0;
    }
  if (a) {
    let c = sg(o, n, e, r, i, s), u = zi(c, t, 0, s);
    e = u.local;
    for (let d = 0; d < o.length; d += 3)
      o[d + 1] < 0 && (o.splice(d, 3), d -= 3);
    for (let d = 0, f = 0; d < u.children.length; d += 3) {
      let h = u.children[d];
      for (; f < o.length && o[f] < h; )
        f += 3;
      o.splice(f, 0, u.children[d], u.children[d + 1], u.children[d + 2]);
    }
  }
  return new ie(e.sort(jt), o);
}
function Yd(n, e) {
  if (!e || !n.length)
    return n;
  let t = [];
  for (let r = 0; r < n.length; r++) {
    let i = n[r];
    t.push(new _e(i.from + e, i.to + e, i.type));
  }
  return t;
}
function sg(n, e, t, r, i, s) {
  function o(l, a) {
    for (let c = 0; c < l.local.length; c++) {
      let u = l.local[c].map(s.mapping, r, a);
      u ? t.push(u) : s.onRemove && s.onRemove(l.local[c].spec);
    }
    for (let c = 0; c < l.children.length; c += 3)
      o(l.children[c + 2], l.children[c] + a + 1);
  }
  for (let l = 0; l < n.length; l += 3)
    n[l + 1] == -1 && o(n[l + 2], e[l] + i + 1);
  return t;
}
function Xd(n, e, t) {
  if (e.isLeaf)
    return null;
  let r = t + e.nodeSize, i = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < r && ((i || (i = [])).push(o), n[s] = null);
  return i;
}
function Qd(n) {
  let e = [];
  for (let t = 0; t < n.length; t++)
    n[t] != null && e.push(n[t]);
  return e;
}
function zi(n, e, t, r) {
  let i = [], s = !1;
  e.forEach((l, a) => {
    let c = Xd(n, l, a + t);
    if (c) {
      s = !0;
      let u = zi(c, l, t + a + 1, r);
      u != Pe && i.push(a, a + l.nodeSize, u);
    }
  });
  let o = Yd(s ? Qd(n) : n, -t).sort(jt);
  if (o.length) {
    let l = new el(e.content);
    for (let a = 0; a < o.length; a++)
      o[a].type.valid(e, o[a], l) || (r.onRemove && r.onRemove(o[a].spec), o.splice(a--, 1));
  }
  return o.length || i.length ? new ie(o, i) : Pe;
}
function jt(n, e) {
  return n.from - e.from || n.to - e.to;
}
function Il(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let r = e[t];
    if (r.from != r.to)
      for (let i = t + 1; i < e.length; i++) {
        let s = e[i];
        if (s.from == r.from) {
          s.to != r.to && (e == n && (e = n.slice()), e[i] = s.copy(s.from, r.to), Ec(e, i + 1, s.copy(r.to, s.to)));
          continue;
        } else {
          s.from < r.to && (e == n && (e = n.slice()), e[t] = r.copy(r.from, s.from), Ec(e, i, r.copy(s.from, r.to)));
          break;
        }
      }
  }
  return e;
}
function Ec(n, e, t) {
  for (; e < n.length && jt(t, n[e]) > 0; )
    e++;
  n.splice(e, 0, t);
}
function uo(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let r = t(n.state);
    r && r != Pe && e.push(r);
  }), n.cursorWrapper && e.push(ie.create(n.state.doc, [n.cursorWrapper.deco])), $t.from(e);
}
function og(n, e, t, r) {
  let { node: i, fromOffset: s, toOffset: o, from: l, to: a } = n.docView.parseRange(e, t), c = n.domSel.range, u, d = c.anchorNode;
  if (d && Kn(n.dom, d) && (u = [{ node: d, offset: c.anchorOffset }], Cs(c) || u.push({ node: c.focusNode, offset: c.focusOffset })), Ve && n.input.lastKeyCode === 8)
    for (let b = o; b > s; b--) {
      let E = i.childNodes[b - 1], C = E.pmViewDesc;
      if (E.nodeName == "BR" && !C) {
        o = b;
        break;
      }
      if (!C || C.size)
        break;
    }
  let f = n.state.doc, h = n.someProp("domParser") || qt.fromSchema(n.state.schema), m = f.resolve(l), g = null, y = h.parse(i, {
    topNode: m.parent,
    topMatch: m.parent.contentMatchAt(m.index()),
    topOpen: !0,
    from: s,
    to: o,
    preserveWhitespace: m.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: u,
    ruleFromNode: lg(r),
    context: m
  });
  if (u && u[0].pos != null) {
    let b = u[0].pos, E = u[1] && u[1].pos;
    E == null && (E = b), g = { anchor: b + l, head: E + l };
  }
  return { doc: y, sel: g, from: l, to: a };
}
const lg = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Ne && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let r = document.createElement("div");
      return r.appendChild(document.createElement("li")), { skip: r };
    } else if (e.parentNode.lastChild == e || Ne && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, ag = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function cg(n, e, t, r, i, s) {
  let o = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let v = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, U = Nl(n, n.domSel.range, v);
    if (U && !n.state.selection.eq(U) && n.domSel.active) {
      if (Ve && Rt && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && Ht(n, "Enter"))
        return;
      let ue = n.state.tr.setSelection(U);
      v == "pointer" ? ue.setMeta("pointer", !0) : v == "key" && ue.scrollIntoView(), o && ue.setMeta("composition", o), n.dispatch(ue);
    }
    return;
  }
  let l = n.state.doc.resolve(e), a = l.sharedDepth(t);
  e = l.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let c = n.state.selection, u = og(n, e, t, s), d = n.state.doc, f = d.slice(u.from, u.to), h, m;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (h = n.state.selection.to, m = "end") : (h = n.state.selection.from, m = "start"), n.input.lastKeyCode = null;
  let g = hg(f.content, u.doc.content, u.from, h, m);
  if (g && n.input.domChangeCount++, (qn && n.input.lastIOSEnter > Date.now() - 225 || Rt) && s.some((v) => _(v) && !ag.test(v.nodeName)) && (!g || g.endA >= g.endB) && Ht(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!g)
    if (i && c instanceof P && !c.empty && c.$head.sameParent(c.$anchor) && !n.composing && !(u.sel && u.sel.anchor != u.sel.head))
      g = { start: c.from, endA: c.to, endB: c.to };
    else {
      if (u.sel) {
        let v = Ac(n, n.state.doc, u.sel);
        if (v && !v.eq(n.state.selection)) {
          let U = n.state.tr.setSelection(v);
          o && U.setMeta("composition", o), n.dispatch(U);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && g.start == g.endB && n.state.selection instanceof P && (g.start > n.state.selection.from && g.start <= n.state.selection.from + 2 && n.state.selection.from >= u.from ? g.start = n.state.selection.from : g.endA < n.state.selection.to && g.endA >= n.state.selection.to - 2 && n.state.selection.to <= u.to && (g.endB += n.state.selection.to - g.endA, g.endA = n.state.selection.to));
  let y = u.doc.resolveNoCache(g.start - u.from), b = u.doc.resolveNoCache(g.endB - u.from), E = d.resolve(g.start), C = y.sameParent(b) && y.parent.inlineContent && E.end() >= g.endA;
  if ((qn && n.input.lastIOSEnter > Date.now() - 225 && (!C || s.some((v) => v.nodeName == "DIV" || v.nodeName == "P")) || !C && fg(u.doc, y.pos, b.pos)) && Ht(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > g.start && (C ? g.endA > g.start && g.endB == g.start : dg(d, g.start, g.endA, y, b)) && Ht(n, "Backspace")) {
    Rt && Ve && n.domSel.suppressChanges();
    return;
  }
  Ve && g.endB == g.start && (n.input.lastChromeDelete = Date.now()), Rt && !C && y.start() != b.start() && b.parentOffset == 0 && y.depth == b.depth && u.sel && u.sel.anchor == u.sel.head && u.sel.head == g.endA && (g.endB -= 2, b = u.doc.resolveNoCache(g.endB - u.from), setTimeout(() => Ht(n, "Enter"), 20));
  let L = g.start, I = g.endA, V = (v) => {
    let U = v || n.state.tr.replace(L, I, u.doc.slice(g.start - u.from, g.endB - u.from));
    if (u.sel) {
      let ue = Ac(n, U.doc, u.sel);
      ue && !(Ve && n.composing && ue.empty && (g.start != g.endB || n.input.lastChromeDelete < Date.now() - 100) && (ue.head == L || ue.head == U.mapping.map(I) - 1)) && U.setSelection(ue);
    }
    return o && U.setMeta("composition", o), U.scrollIntoView();
  }, K;
  if (C)
    if (y.pos == b.pos) {
      let v = V(n.state.tr.delete(L, I)), U = d.resolve(g.start).marksAcross(d.resolve(g.endA));
      U && v.ensureMarks(U), n.dispatch(v);
    } else if (
      // Adding or removing a mark
      g.endA == g.endB && (K = ug(y.parent.content.cut(y.parentOffset, b.parentOffset), E.parent.content.cut(E.parentOffset, g.endA - E.start())))
    ) {
      let v = V(n.state.tr);
      K.type == "add" ? v.addMark(L, I, K.mark) : v.removeMark(L, I, K.mark), n.dispatch(v);
    } else if (y.parent.child(y.index()).isText && y.index() == b.index() - (b.textOffset ? 0 : 1)) {
      let v = y.parent.textBetween(y.parentOffset, b.parentOffset), U = () => V(n.state.tr.insertText(v, L, I));
      n.someProp("handleTextInput", (ue) => ue(n, L, I, v, U)) || n.dispatch(U());
    } else
      n.dispatch(V());
  else
    n.dispatch(V());
}
function Ac(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : Gn(n, e.resolve(t.anchor), e.resolve(t.head));
}
function ug(n, e) {
  let t = n.firstChild.marks, r = e.firstChild.marks, i = t, s = r, o, l, a;
  for (let u = 0; u < r.length; u++)
    i = r[u].removeFromSet(i);
  for (let u = 0; u < t.length; u++)
    s = t[u].removeFromSet(s);
  if (i.length == 1 && s.length == 0)
    l = i[0], o = "add", a = (u) => u.mark(l.addToSet(u.marks));
  else if (i.length == 0 && s.length == 1)
    l = s[0], o = "remove", a = (u) => u.mark(l.removeFromSet(u.marks));
  else
    return null;
  let c = [];
  for (let u = 0; u < e.childCount; u++)
    c.push(a(e.child(u)));
  if (x.from(c).eq(n))
    return { mark: l, type: o };
}
function dg(n, e, t, r, i) {
  if (
    // The content must have shrunk
    t - e <= i.pos - r.pos || // newEnd must point directly at or after the end of the block that newStart points into
    fo(r, !0, !1) < i.pos
  )
    return !1;
  let s = n.resolve(e);
  if (!r.parent.inlineContent) {
    let l = s.nodeAfter;
    return l != null && t == e + l.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock)
    return !1;
  let o = n.resolve(fo(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || fo(o, !0, !1) < t ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content);
}
function fg(n, e, t) {
  let r = 0, i = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? r++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && i++;
  }), i == 0 && r == 1;
}
function fo(n, e, t) {
  let r = n.depth, i = e ? n.end() : n.pos;
  for (; r > 0 && (e || n.indexAfter(r) == n.node(r).childCount); )
    r--, i++, e = !1;
  if (t) {
    let s = n.node(r).maybeChild(n.indexAfter(r));
    for (; s && !s.isLeaf; )
      s = s.firstChild, i++;
  }
  return i;
}
function hg(n, e, t, r, i) {
  let s = n.findDiffStart(e, t), o = t + n.size, l = t + e.size;
  if (s == null)
    return null;
  let { a, b: c } = n.findDiffEnd(e, o, l);
  if (i == "end") {
    let u = Math.max(0, s - Math.min(a, c));
    r -= a + u - s;
  }
  if (a < s && o < l) {
    let u = r <= s && r >= a ? s - r : 0;
    s -= u, c = s + (c - a), a = s;
  } else if (c < s) {
    let u = r <= s && r >= c ? s - r : 0;
    s -= u, a = s + (a - c), c = s;
  }
  return { start: s, endA: a, endB: c };
}
const pg = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
};
class mg {
  constructor(e) {
    this.view = e, this.queue = [], this.flushingSoon = -1, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.started = !1, this.observer = new window.MutationObserver((t) => {
      for (let r = 0; r < t.length; r++)
        this.queue.push(t[r]);
      Ne && e.composing && t.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    });
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush(e = !1) {
    this.flushingSoon > -1 ? (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush(!0)) : e && this.flush(!0);
  }
  start() {
    this.observer.takeRecords(), this.observer.observe(this.view.dom, pg), this.started = !0;
  }
  stop() {
    let e = this.observer.takeRecords();
    if (e.length) {
      for (let t = 0; t < e.length; t++)
        this.queue.push(e[t]);
      window.setTimeout(() => this.flush(), 20);
    }
    this.observer.disconnect(), this.started = !1;
  }
  stopped(e) {
    if (!this.started)
      return e();
    this.stop();
    try {
      return e();
    } finally {
      this.start();
    }
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode)
      return !0;
    let t = /* @__PURE__ */ new Set(), r;
    for (let s = e.focusNode; s; s = jn(s))
      t.add(s);
    for (let s = e.anchorNode; s; s = jn(s))
      if (t.has(s)) {
        r = s;
        break;
      }
    let i = r && this.view.docView.nearestDesc(r);
    if (i && i.ignoreMutation({
      type: "selection",
      target: be(r) ? r.parentNode : r
    }))
      return this.view.domSel.ignore(e), !0;
  }
  pendingRecords() {
    for (let e of this.observer.takeRecords())
      this.queue.push(e);
    return this.queue;
  }
  flush(e = !0) {
    let { view: t } = this;
    if (!t.docView || this.flushingSoon > -1)
      return;
    let r = this.pendingRecords();
    r.length && (this.queue = []), e && t.domSel.read();
    let i = !t.domSel.suppress && !t.domSel.synced && !!Hd(t) && !this.ignoreSelectionChange(t.domSel.range), s = -1, o = -1, l = !1, a = [];
    if (t.editable)
      for (let u = 0; u < r.length; u++) {
        let d = this.registerMutation(r[u], a);
        d && (s = s < 0 ? d.from : Math.min(d.from, s), o = o < 0 ? d.to : Math.max(d.to, o), d.typeOver && (l = !0));
      }
    if (a.some((u) => u.nodeName == "BR") && (t.input.lastKeyCode == 8 || t.input.lastKeyCode == 46 || Ve && (t.composing || t.input.compositionEndedAt > Date.now() - 50) && r.some((u) => u.type == "childList" && u.removedNodes.length))) {
      for (let u of a)
        if (u.nodeName == "BR" && u.parentNode) {
          let d = u.nextSibling;
          for (; d && _(d); ) {
            if (d.contentEditable == "false") {
              u.parentNode.removeChild(u);
              break;
            }
            d = d.firstChild;
          }
        }
    } else if (it && a.length) {
      let u = a.filter((d) => d.nodeName == "BR");
      if (u.length == 2) {
        let [d, f] = u;
        d.parentNode && d.parentNode.parentNode == f.parentNode ? f.remove() : d.remove();
      } else {
        let { focusNode: d } = t.domSel.range;
        for (let f of u) {
          let h = f.parentNode;
          h && h.nodeName == "LI" && (!d || yg(t, d) != h) && f.remove();
        }
      }
    }
    let c = null;
    s < 0 && i && t.domSel.active && t.input.lastFocus > Date.now() - 200 && t.input.lastTouch < Date.now() - 300 && Cs(t.domSel.range) && (c = Nl(t, t.domSel.range)) && c.eq(H.near(t.state.doc.resolve(0), 1)) ? (t.input.lastFocus = 0, t.domSel.sync(), t.scrollToSelection()) : (s > -1 || i) && (s > -1 && gg(t), t.input.badSafariComposition && (t.input.badSafariComposition = !1, bg(t, a)), cg(this.view, s, o, i, l, a), t.docView && t.docView.damage ? t.updateState(t.state) : i && t.domSel.sync());
  }
  registerMutation(e, t) {
    var r;
    if (t.indexOf(e.target) > -1)
      return null;
    let i;
    for (let s = e.target; s && !(i = this.view.docView.getDesc(s)); s = s.parentNode)
      ;
    if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e))
      return null;
    if (e.type == "childList") {
      for (let d = 0; d < e.addedNodes.length; d++) {
        let f = e.addedNodes[d];
        t.push(f), be(f) && (this.lastChangedTextNode = f);
      }
      if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target))
        return i.markDamage(
          4
          /* Damage.Structure */
        ), { from: i.posBefore, to: i.posAfter };
      let s = e.previousSibling, o = e.nextSibling, l = s && s.parentNode == e.target ? Be(s) + 1 : 0, a = i.localPosFromDOM(e.target, l, -1), c = o && o.parentNode == e.target ? Be(o) : e.target.childNodes.length, u = i.localPosFromDOM(e.target, c, 1);
      return i.markDamage(
        !((r = i.contentDOM) === null || r === void 0) && r.contains(e.target) ? 2 : 4
        /* Damage.Structure */
      ), { from: a, to: u };
    } else return e.type == "attributes" ? (i.markDamage(
      4
      /* Damage.Structure */
    ), { from: i.posAtStart - i.border, to: i.posAtEnd + i.border }) : (this.lastChangedTextNode = e.target, i.markDamage(
      i instanceof Kr && e.target == i.nodeDOM ? 8 : 4
      /* Damage.Structure */
    ), {
      from: i.posAtStart,
      to: i.posAtEnd,
      // An event was generated for a text change that didn't change
      // any text. Mark the dom change to fall back to assuming the
      // selection was typed over with an identical value if it can't
      // find another change.
      typeOver: e.target.nodeValue == e.oldValue
    });
  }
}
let Mc = /* @__PURE__ */ new WeakMap(), vc = !1;
function gg(n) {
  if (!Mc.has(n) && (Mc.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = it, vc)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), vc = !0;
  }
}
function yg(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let r = n.docView.nearestDesc(t, !0);
    if (r && r.node.isBlock)
      return t;
  }
  return null;
}
function bg(n, e) {
  var t;
  let { focusNode: r, focusOffset: i } = n.domSel.range;
  for (let s of e)
    if (((t = s.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
      let o = s.nextSibling;
      for (; o && o.nodeName != "TD" && o.nodeName != "TH"; )
        o = o.nextSibling;
      if (o) {
        let l = o;
        for (; ; ) {
          let a = l.firstChild;
          if (!a || !_(a) || a.contentEditable == "false" || /^(BR|IMG)$/.test(a.nodeName))
            break;
          l = a;
        }
        l.insertBefore(s, l.firstChild), r == s && n.domSelection().collapse(s, i);
      } else
        s.parentNode.removeChild(s);
    }
}
class Zd {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new _m(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Dc), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Rc(this), Nc(this), this.nodeViews = Lc(this), this.docView = ac(this.state.doc, Oc(this), uo(this), this.dom, this), this.domObserver = new mg(this), this.domSel = new Om(this), this.domObserver.start(), this.domSel.read(), zm(this), this.updatePluginViews();
  }
  /**
  Holds `true` when a
  [composition](https://w3c.github.io/uievents/#events-compositionevents)
  is active.
  */
  get composing() {
    return this.input.composing;
  }
  /**
  The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
  */
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e)
        this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  /**
  Update the view's props. Will immediately cause an update to
  the DOM.
  */
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Qo(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Dc), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  /**
  Update the view by updating existing props object with the object
  given as argument. Equivalent to `view.update(Object.assign({},
  view.props, props))`.
  */
  setProps(e) {
    let t = {};
    for (let r in this._props)
      t[r] = this._props[r];
    t.state = this.state;
    for (let r in e)
      t[r] = e[r];
    this.update(t);
  }
  /**
  Update the editor's `state` prop, without touching any of the
  other props.
  */
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var r;
    let i = this.state, s = !1, o = !1;
    e.storedMarks && this.composing && (Kd(this), o = !0), this.state = e;
    let l = i.plugins != e.plugins || this._props.plugins != t.plugins;
    if (l || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let h = Lc(this);
      Sg(h, this.nodeViews) && (this.nodeViews = h, s = !0);
    }
    (l || t.handleDOMEvents != this._props.handleDOMEvents) && Qo(this), this.editable = Rc(this), Nc(this);
    let a = uo(this), c = Oc(this), u = i.plugins != e.plugins && !i.doc.eq(e.doc) ? "reset" : e.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve", d = s || !this.docView.matchesNode(e.doc, c, a);
    (d || !e.selection.eq(i.selection) || !this.domSel.synced && this.domSel.active) && (o = !0);
    let f = u == "preserve" && o && this.dom.style.overflowAnchor == null && Qp(this);
    o && this.domObserver.stopped(() => {
      let h = d && Ve && !this.composing && !i.selection.empty && !e.selection.empty && kg(i.selection, e.selection);
      if (d) {
        let m = Ve ? this.trackWrites = this.domSel.range.focusNode : null;
        if (this.composing && (this.input.compositionNode = Qm(this)), s || !this.docView.update(e.doc, c, a, this, -1)) {
          let g = this.docView.outerDeco;
          this.docView.destroy(), this.docView = ac(e.doc, c, a, this.dom, this, g);
        }
        m && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (h = !0);
      }
      this.domSel.sync(h);
    }), this.updatePluginViews(i), !((r = this.dragging) === null || r === void 0) && r.node && !i.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, i), u == "reset" ? this.dom.scrollTop = 0 : u == "to selection" ? this.scrollToSelection() : f && Zp(f);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let e = this.domSel.range.focusNode;
    if (!(!e || !this.domSel.active)) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof D) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        _(t) && ic(this, t.getBoundingClientRect(), e);
      } else
        ic(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); )
      e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let t = 0; t < this.directPlugins.length; t++) {
        let r = this.directPlugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
      for (let t = 0; t < this.state.plugins.length; t++) {
        let r = this.state.plugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
    } else
      for (let t = 0; t < this.pluginViews.length; t++) {
        let r = this.pluginViews[t];
        r.update && r.update(this, e);
      }
  }
  updateDraggedNode(e, t) {
    let r = e.node, i = -1;
    if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node)
      i = r.from;
    else {
      let s = r.from + (this.state.doc.content.size - t.doc.content.size);
      (s > 0 && s < this.state.doc.content.size && this.state.doc.nodeAt(s)) == r.node && (i = s);
    }
    this.dragging = new Gd(e.slice, e.move, i < 0 ? void 0 : D.create(this.state.doc, i));
  }
  someProp(e, t) {
    let r = this._props && this._props[e], i;
    if (r != null && (i = t ? t(r) : r))
      return i;
    for (let o = 0; o < this.directPlugins.length; o++) {
      let l = this.directPlugins[o].props[e];
      if (l != null && (i = t ? t(l) : l))
        return i;
    }
    let s = this.state.plugins;
    if (s)
      for (let o = 0; o < s.length; o++) {
        let l = s[o].props[e];
        if (l != null && (i = t ? t(l) : l))
          return i;
      }
  }
  /**
  Query whether the view has focus.
  */
  hasFocus() {
    return this.root.activeElement == this.dom;
  }
  /**
  Focus the editor.
  */
  focus() {
    this.editable && Sd(this.dom), this.domSel.sync();
  }
  /**
  Get the document root in which the editor exists. This will
  usually be the top-level `document`, but might be a [shadow
  DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
  root if the editor is inside one.
  */
  get root() {
    let e = this.dom.isConnected !== !1;
    e || (this._root = null);
    let t = this._root;
    if (t == null && e) {
      for (let r = this.dom.parentNode; r; r = r.parentNode)
        if (r.nodeType == 9 || r.nodeType == 11 && r.host)
          return r.getSelection || (Object.getPrototypeOf(r).getSelection = () => r.ownerDocument.getSelection()), this._root = r;
    }
    return t || document;
  }
  /**
  When an existing editor view is moved to a new document or
  shadow tree, call this to make it recompute its root.
  */
  updateRoot() {
    this._root = null;
  }
  /**
  Given a pair of viewport coordinates, return the document
  position that corresponds to them. May return null if the given
  coordinates aren't inside of the editor. When an object is
  returned, its `pos` property is the position nearest to the
  coordinates, and its `inside` property holds the position of the
  inner node that the position falls inside of, or -1 if it is at
  the top level, not in any node.
  */
  posAtCoords(e) {
    return im(this, e);
  }
  /**
  Returns the viewport rectangle at a given document position.
  `left` and `right` will be the same number, as this returns a
  flat cursor-ish rectangle. If the position is between two things
  that aren't directly adjacent, `side` determines which element
  is used. When < 0, the element before the position is used,
  otherwise the element after.
  */
  coordsAtPos(e, t = 1) {
    return Td(this, e, t);
  }
  /**
  Find the DOM position that corresponds to the given document
  position. When `side` is negative, find the position as close as
  possible to the content before the position. When positive,
  prefer positions close to the content after the position. When
  zero, prefer as shallow a position as possible.
  
  Note that you should **not** mutate the editor's internal DOM,
  only inspect it (and even that is usually not necessary).
  */
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  /**
  Find the DOM node that represents the document node after the
  given position. May return `null` when the position doesn't point
  in front of a node or if the node is inside an opaque node view.
  
  This is intended to be able to call things like
  `getBoundingClientRect` on that DOM node. Do **not** mutate the
  editor DOM directly, or add styling this way, since that will be
  immediately overriden by the editor as it redraws the node.
  */
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  /**
  Find the document position that corresponds to a given DOM
  position. (Whenever possible, it is preferable to inspect the
  document structure directly, rather than poking around in the
  DOM, but sometimes—for example when interpreting an event
  target—you don't have a choice.)
  
  The `bias` parameter can be used to influence which side of a DOM
  node to use when the position is inside a leaf node.
  */
  posAtDOM(e, t, r = -1) {
    let i = this.docView.posFromDOM(e, t, r);
    if (i == null)
      throw new RangeError("DOM position not inside the editor");
    return i;
  }
  /**
  Find out whether the selection is at the end of a textblock when
  moving in a given direction. When, for example, given `"left"`,
  it will return true if moving left from the current cursor
  position would leave that position's parent textblock. Will apply
  to the view's current state by default, but it is possible to
  pass a different state.
  */
  endOfTextblock(e, t) {
    return cm(this, t || this.state, e);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(e, t) {
    return Br(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(e, t) {
    return Br(this, e, null, !0, t || new ClipboardEvent("paste"));
  }
  /**
  Serialize the given slice as it would be if it was copied from
  this editor. Returns a DOM element that contains a
  representation of the slice as its children, a textual
  representation, and the transformed slice (which can be
  different from the given input due to hooks like
  [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
  */
  serializeForClipboard(e) {
    return Ol(this, e);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (Fm(this), this.domSel.destroy(), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], uo(this), this, -1), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Wp());
  }
  /**
  This is true when the view has been
  [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
  used anymore).
  */
  get isDestroyed() {
    return this.docView == null;
  }
  /**
  Used for testing.
  */
  dispatchEvent(e) {
    return $m(this, e);
  }
  /**
  @internal
  */
  domSelection() {
    return this.root.getSelection();
  }
}
Zd.prototype.dispatch = function(n) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n) : this.updateState(this.state.apply(n));
};
function Oc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n.editable), n.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n.state)), t)
      for (let r in t)
        r == "class" ? e.class += " " + t[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + t[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(t[r]));
  }), e.translate || (e.translate = "no"), [_e.node(0, n.state.doc.content.size, e)];
}
function Nc(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: _e.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function Rc(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function kg(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function Lc(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(r) {
    for (let i in r)
      Object.prototype.hasOwnProperty.call(e, i) || (e[i] = r[i]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function Sg(n, e) {
  let t = 0, r = 0;
  for (let i in n) {
    if (n[i] != e[i])
      return !0;
    t++;
  }
  for (let i in e)
    r++;
  return t != r;
}
function Dc(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Qt = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, Fi = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, wg = typeof navigator < "u" && /Mac/.test(navigator.platform), xg = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Oe = 0; Oe < 10; Oe++) Qt[48 + Oe] = Qt[96 + Oe] = String(Oe);
for (var Oe = 1; Oe <= 24; Oe++) Qt[Oe + 111] = "F" + Oe;
for (var Oe = 65; Oe <= 90; Oe++)
  Qt[Oe] = String.fromCharCode(Oe + 32), Fi[Oe] = String.fromCharCode(Oe);
for (var ho in Qt) Fi.hasOwnProperty(ho) || (Fi[ho] = Qt[ho]);
function Cg(n) {
  var e = wg && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || xg && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? Fi : Qt)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const Tg = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), Eg = typeof navigator < "u" && /Win/.test(navigator.platform);
function Ag(n) {
  let e = n.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let r, i, s, o;
  for (let l = 0; l < e.length - 1; l++) {
    let a = e[l];
    if (/^(cmd|meta|m)$/i.test(a))
      o = !0;
    else if (/^a(lt)?$/i.test(a))
      r = !0;
    else if (/^(c|ctrl|control)$/i.test(a))
      i = !0;
    else if (/^s(hift)?$/i.test(a))
      s = !0;
    else if (/^mod$/i.test(a))
      Tg ? o = !0 : i = !0;
    else
      throw new Error("Unrecognized modifier name: " + a);
  }
  return r && (t = "Alt-" + t), i && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function Mg(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n)
    e[Ag(t)] = n[t];
  return e;
}
function po(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function vg(n) {
  return new me({ props: { handleKeyDown: Pl(n) } });
}
function Pl(n) {
  let e = Mg(n);
  return function(t, r) {
    let i = Cg(r), s, o = e[po(i, r)];
    if (o && o(t.state, t.dispatch, t))
      return !0;
    if (i.length == 1 && i != " ") {
      if (r.shiftKey) {
        let l = e[po(i, r, !1)];
        if (l && l(t.state, t.dispatch, t))
          return !0;
      }
      if ((r.altKey || r.metaKey || r.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(Eg && r.ctrlKey && r.altKey) && (s = Qt[r.keyCode]) && s != i) {
        let l = e[po(s, r)];
        if (l && l(t.state, t.dispatch, t))
          return !0;
      }
    }
    return !1;
  };
}
const Bl = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ef(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const tf = (n, e, t) => {
  let r = ef(n, t);
  if (!r)
    return !1;
  let i = _l(r);
  if (!i) {
    let o = r.blockRange(), l = o && Xn(o);
    return l == null ? !1 : (e && e(n.tr.lift(o, l).scrollIntoView()), !0);
  }
  let s = i.nodeBefore;
  if (df(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Yn(s, "end") || D.isSelectable(s)))
    for (let o = r.depth; ; o--) {
      let l = ws(n.doc, r.before(o), r.after(o), O.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(Yn(s, "end") ? H.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : D.create(a.doc, i.pos - s.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || r.node(o - 1).childCount > 1)
        break;
    }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - s.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Og = (n, e, t) => {
  let r = ef(n, t);
  if (!r)
    return !1;
  let i = _l(r);
  return i ? nf(n, i, e) : !1;
}, Ng = (n, e, t) => {
  let r = sf(n, t);
  if (!r)
    return !1;
  let i = zl(r);
  return i ? nf(n, i, e) : !1;
};
function nf(n, e, t) {
  let r = e.nodeBefore, i = r, s = e.pos - 1;
  for (; !i.isTextblock; s--) {
    if (i.type.spec.isolating)
      return !1;
    let u = i.lastChild;
    if (!u)
      return !1;
    i = u;
  }
  let o = e.nodeAfter, l = o, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating)
      return !1;
    let u = l.firstChild;
    if (!u)
      return !1;
    l = u;
  }
  let c = ws(n.doc, s, a, O.empty);
  if (!c || c.from != s || c instanceof ye && c.slice.size >= a - s)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(P.create(u.doc, s)), t(u.scrollIntoView());
  }
  return !0;
}
function Yn(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const rf = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    s = _l(r);
  }
  let o = s && s.nodeBefore;
  return !o || !D.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(D.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function _l(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function sf(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const of = (n, e, t) => {
  let r = sf(n, t);
  if (!r)
    return !1;
  let i = zl(r);
  if (!i)
    return !1;
  let s = i.nodeAfter;
  if (df(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Yn(s, "start") || D.isSelectable(s))) {
    let o = ws(n.doc, r.before(), r.after(), O.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let l = n.tr.step(o);
        l.setSelection(Yn(s, "start") ? H.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : D.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, lf = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    s = zl(r);
  }
  let o = s && s.nodeAfter;
  return !o || !D.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(D.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function zl(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      let t = n.node(e);
      if (n.index(e) + 1 < t.childCount)
        return n.doc.resolve(n.after(e + 1));
      if (t.type.spec.isolating)
        break;
    }
  return null;
}
const Rg = (n, e) => {
  let t = n.selection, r = t instanceof D, i;
  if (r) {
    if (t.node.isTextblock || !en(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Ss(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let s = n.tr.join(i);
    r && s.setSelection(D.create(s.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, Lg = (n, e) => {
  let t = n.selection, r;
  if (t instanceof D) {
    if (t.node.isTextblock || !en(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Ss(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Dg = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), s = i && Xn(i);
  return s == null ? !1 : (e && e(n.tr.lift(i, s).scrollIntoView()), !0);
}, af = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Fl(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Ig = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), s = t.indexAfter(-1), o = Fl(i.contentMatchAt(s));
  if (!o || !i.canReplaceWith(s, s, o))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, o.createAndFill());
    a.setSelection(H.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, cf = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Je || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let s = Fl(i.parent.contentMatchAt(i.indexAfter()));
  if (!s || !s.isTextblock)
    return !1;
  if (e) {
    let o = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(o, s.createAndFill());
    l.setSelection(P.create(l.doc, o + 1)), e(l.scrollIntoView());
  }
  return !0;
}, uf = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (Lt(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Xn(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Pg(n) {
  return (e, t) => {
    if (e.selection instanceof D && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Lt(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof P || e.selection instanceof Je) && r.deleteSelection();
    let { $from: i } = r.selection, s = r.steps.length, o = [], l, a, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), a = Fl(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), o.unshift(c && a ? { type: a } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        o.unshift(null);
      }
    let d = i.pos, f = Lt(r.doc, d, o.length, o);
    if (f || (o[0] = a ? { type: a } : null, f = Lt(r.doc, d, o.length, o)), !f)
      return !1;
    if (r.split(d, o.length, o), !c && u && i.node(l).type != a) {
      let h = r.mapping.slice(s), m = h.map(i.before(l)), g = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(g.index(), g.index() + 1, a) && r.setNodeMarkup(h.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Bg = Pg(), _g = (n, e) => {
  let { $from: t, to: r } = n.selection, i, s = t.sharedDepth(r);
  return s == 0 ? !1 : (i = t.before(s), e && e(n.tr.setSelection(D.create(n.doc, i))), !0);
};
function zg(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, s = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(i.isTextblock || en(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function df(n, e, t, r) {
  let i = e.nodeBefore, s = e.nodeAfter, o, l, a = i.type.spec.isolating || s.type.spec.isolating;
  if (!a && zg(n, e, t))
    return !0;
  let c = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (o = (l = i.contentMatchAt(i.childCount)).findWrapping(s.type)) && l.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let h = e.pos + s.nodeSize, m = x.empty;
      for (let b = o.length - 1; b >= 0; b--)
        m = x.from(o[b].create(null, m));
      m = x.from(i.copy(m));
      let g = n.tr.step(new Te(e.pos - 1, h, e.pos, h, new O(m, 1, 0), o.length, !0)), y = g.doc.resolve(h + 2 * o.length);
      y.nodeAfter && y.nodeAfter.type == i.type && en(g.doc, y.pos) && g.join(y.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || r > 0 && a ? null : H.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && Xn(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && Yn(s, "start", !0) && Yn(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = s, y = 1;
    for (; !g.isTextblock; g = g.firstChild)
      y++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let b = x.empty;
        for (let C = m.length - 1; C >= 0; C--)
          b = x.from(m[C].copy(b));
        let E = n.tr.step(new Te(e.pos - m.length, e.pos + s.nodeSize, e.pos + y, e.pos + s.nodeSize - y, new O(b, m.length, 0), 0, !0));
        t(E.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ff(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, s = i.depth;
    for (; i.node(s).isInline; ) {
      if (!s)
        return !1;
      s--;
    }
    return i.node(s).isTextblock ? (t && t(e.tr.setSelection(P.create(e.doc, n < 0 ? i.start(s) : i.end(s)))), !0) : !1;
  };
}
const Fg = ff(-1), Hg = ff(1);
function $g(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s), l = o && xl(o, n, e);
    return l ? (r && r(t.tr.wrap(o, l).scrollIntoView()), !0) : !1;
  };
}
function Ic(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let s = 0; s < t.selection.ranges.length && !i; s++) {
      let { $from: { pos: o }, $to: { pos: l } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, l, (a, c) => {
        if (i)
          return !1;
        if (!(!a.isTextblock || a.hasMarkup(n, e)))
          if (a.type == n)
            i = !0;
          else {
            let u = t.doc.resolve(c), d = u.index();
            i = u.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let s = t.tr;
      for (let o = 0; o < t.selection.ranges.length; o++) {
        let { $from: { pos: l }, $to: { pos: a } } = t.selection.ranges[o];
        s.setBlockType(l, a, n, e);
      }
      r(s.scrollIntoView());
    }
    return !0;
  };
}
function Hl(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Hl(Bl, tf, rf);
Hl(Bl, of, lf);
Hl(af, cf, uf, Bg);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Vg(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s);
    if (!o)
      return !1;
    let l = r ? t.tr : null;
    return Wg(l, o, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function Wg(n, e, t, r = null) {
  let i = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = o.resolve(e.start - 2);
    s = new Di(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new Di(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = xl(s, t, r, e);
  return l ? (n && Ug(n, e, l, i, t), !0) : !1;
}
function Ug(n, e, t, r, i) {
  let s = x.empty;
  for (let u = t.length - 1; u >= 0; u--)
    s = x.from(t[u].type.create(t[u].attrs, s));
  n.step(new Te(e.start - (r ? 2 : 0), e.end, e.start, e.end, new O(s, 0, 0), t.length, !0));
  let o = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == i && (o = u + 1);
  let l = t.length - o, a = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && l && Lt(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += c.child(u).nodeSize;
  return n;
}
function Hi(n, e) {
  return n instanceof Fo ? e == n : n.indexOf(e) > -1;
}
function jg(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (o) => o.childCount > 0 && Hi(n, o.firstChild.type));
    return s ? t ? Hi(n, r.node(s.depth - 1).type) ? Kg(e, t, s) : qg(e, t, s) : !0 : !1;
  };
}
function Kg(n, e, t) {
  let r = n.tr, i = t.end, s = t.$to.end(t.depth), o = t.parent.child(t.endIndex - 1).type;
  i < s && (r.step(new Te(i - 1, s, i, s, new O(x.from(o.create(null, t.parent.copy())), 1, 0), 1, !0)), t = new Di(r.doc.resolve(t.$from.pos), r.doc.resolve(s), t.depth));
  const l = Xn(t);
  if (l == null)
    return !1;
  r.lift(t, l);
  let a = r.doc.resolve(r.mapping.map(i, -1) - 1);
  return en(r.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && r.join(a.pos), e(r.scrollIntoView()), !0;
}
function qg(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let s = r.doc.resolve(t.start), o = s.nodeAfter;
  if (r.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, c = s.node(-1), u = s.index(-1);
  if (!c.canReplace(u + (l ? 0 : 1), u + 1, o.content.append(a ? x.empty : x.from(i))))
    return !1;
  let d = s.pos, f = d + o.nodeSize;
  return r.step(new Te(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new O((l ? x.empty : x.from(i.copy(x.empty))).append(a ? x.empty : x.from(i.copy(x.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Gg(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (c) => c.childCount > 0 && Hi(n, c.firstChild.type));
    if (!s)
      return !1;
    let o = s.startIndex;
    if (o == 0)
      return !1;
    let l = s.parent, a = l.child(o - 1);
    if (!Hi(n, a.type))
      return !1;
    if (t) {
      let c = a.lastChild && a.lastChild.type == l.type, u = x.from(c ? a.lastChild.lastChild.type.create() : null), d = new O(x.from(a.type.create(null, x.from(l.type.create(null, u)))), c ? 3 : 1, 0), f = s.start, h = s.end;
      t(e.tr.step(new Te(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function As(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: i } = t, { storedMarks: s } = t;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return s;
    },
    get selection() {
      return r;
    },
    get doc() {
      return i;
    },
    get tr() {
      return r = t.selection, i = t.doc, s = t.storedMarks, t;
    }
  };
}
class Ms {
  constructor(e) {
    this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: e, editor: t, state: r } = this, { view: i } = t, { tr: s } = r, o = this.buildProps(s);
    return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...u) => {
      const d = a(...u)(o);
      return !s.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(s), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, l = [], a = !!e, c = e || s.tr, u = () => (!a && t && !c.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(c), l.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const y = this.buildProps(c, t), b = h(...g)(y);
        return l.push(b), d;
      }])),
      run: u
    };
    return d;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, i = !1, s = e || r.tr, o = this.buildProps(s, i);
    return {
      ...Object.fromEntries(Object.entries(t).map(([a, c]) => [a, (...u) => c(...u)({ ...o, dispatch: void 0 })])),
      chain: () => this.createChain(s, i)
    };
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, l = {
      tr: e,
      editor: i,
      view: o,
      state: As({
        state: s,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([a, c]) => [a, (...u) => c(...u)(l)]));
      }
    };
    return l;
  }
}
class Jg {
  constructor() {
    this.callbacks = {};
  }
  on(e, t) {
    return this.callbacks[e] || (this.callbacks[e] = []), this.callbacks[e].push(t), this;
  }
  emit(e, ...t) {
    const r = this.callbacks[e];
    return r && r.forEach((i) => i.apply(this, t)), this;
  }
  off(e, t) {
    const r = this.callbacks[e];
    return r && (t ? this.callbacks[e] = r.filter((i) => i !== t) : delete this.callbacks[e]), this;
  }
  once(e, t) {
    const r = (...i) => {
      this.off(e, r), t.apply(this, i);
    };
    return this.on(e, r);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
}
function R(n, e, t) {
  return n.config[e] === void 0 && n.parent ? R(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? R(n.parent, e, t) : null
  }) : n.config[e];
}
function vs(n) {
  const e = n.filter((i) => i.type === "extension"), t = n.filter((i) => i.type === "node"), r = n.filter((i) => i.type === "mark");
  return {
    baseExtensions: e,
    nodeExtensions: t,
    markExtensions: r
  };
}
function hf(n) {
  const e = [], { nodeExtensions: t, markExtensions: r } = vs(n), i = [...t, ...r], s = {
    default: null,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  };
  return n.forEach((o) => {
    const l = {
      name: o.name,
      options: o.options,
      storage: o.storage,
      extensions: i
    }, a = R(o, "addGlobalAttributes", l);
    if (!a)
      return;
    a().forEach((u) => {
      u.types.forEach((d) => {
        Object.entries(u.attributes).forEach(([f, h]) => {
          e.push({
            type: d,
            name: f,
            attribute: {
              ...s,
              ...h
            }
          });
        });
      });
    });
  }), i.forEach((o) => {
    const l = {
      name: o.name,
      options: o.options,
      storage: o.storage
    }, a = R(o, "addAttributes", l);
    if (!a)
      return;
    const c = a();
    Object.entries(c).forEach(([u, d]) => {
      const f = {
        ...s,
        ...d
      };
      typeof (f == null ? void 0 : f.default) == "function" && (f.default = f.default()), f != null && f.isRequired && (f == null ? void 0 : f.default) === void 0 && delete f.default, e.push({
        type: o.name,
        name: u,
        attribute: f
      });
    });
  }), e;
}
function Ae(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n])
      throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
function J(...n) {
  return n.filter((e) => !!e).reduce((e, t) => {
    const r = { ...e };
    return Object.entries(t).forEach(([i, s]) => {
      if (i === "__proto__") {
        Object.defineProperty(r, i, {
          configurable: !0,
          enumerable: !0,
          value: s,
          writable: !0
        });
        return;
      }
      if (!r[i]) {
        r[i] = s;
        return;
      }
      if (i === "class") {
        const l = s ? String(s).split(" ") : [], a = r[i] ? r[i].split(" ") : [], c = l.filter((u) => !a.includes(u));
        r[i] = [...a, ...c].join(" ");
      } else if (i === "style") {
        const l = s ? s.split(";").map((u) => u.trim()).filter(Boolean) : [], a = r[i] ? r[i].split(";").map((u) => u.trim()).filter(Boolean) : [], c = /* @__PURE__ */ new Map();
        a.forEach((u) => {
          const [d, f] = u.split(":").map((h) => h.trim());
          c.set(d, f);
        }), l.forEach((u) => {
          const [d, f] = u.split(":").map((h) => h.trim());
          c.set(d, f);
        }), r[i] = Array.from(c.entries()).map(([u, d]) => `${u}: ${d}`).join("; ");
      } else
        r[i] = s;
    }), r;
  }, {});
}
function tl(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : {
    [t.name]: n.attrs[t.name]
  }).reduce((t, r) => J(t, r), {});
}
function pf(n) {
  return typeof n == "function";
}
function $(n, e = void 0, ...t) {
  return pf(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Yg(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function Xg(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function Pc(n, e) {
  return "style" in n ? n : {
    ...n,
    getAttrs: (t) => {
      const r = n.getAttrs ? n.getAttrs(t) : n.attrs;
      if (r === !1)
        return !1;
      const i = e.reduce((s, o) => {
        const l = o.attribute.parseHTML ? o.attribute.parseHTML(t) : Xg(t.getAttribute(o.name));
        return l == null ? s : {
          ...s,
          [o.name]: l
        };
      }, {});
      return { ...r, ...i };
    }
  };
}
function Bc(n) {
  return Object.fromEntries(
    // @ts-ignore
    Object.entries(n).filter(([e, t]) => e === "attrs" && Yg(t) ? !1 : t != null)
  );
}
function Qg(n, e) {
  var t;
  const r = hf(n), { nodeExtensions: i, markExtensions: s } = vs(n), o = (t = i.find((c) => R(c, "topNode"))) === null || t === void 0 ? void 0 : t.name, l = Object.fromEntries(i.map((c) => {
    const u = r.filter((b) => b.type === c.name), d = {
      name: c.name,
      options: c.options,
      storage: c.storage,
      editor: e
    }, f = n.reduce((b, E) => {
      const C = R(E, "extendNodeSchema", d);
      return {
        ...b,
        ...C ? C(c) : {}
      };
    }, {}), h = Bc({
      ...f,
      content: $(R(c, "content", d)),
      marks: $(R(c, "marks", d)),
      group: $(R(c, "group", d)),
      inline: $(R(c, "inline", d)),
      atom: $(R(c, "atom", d)),
      selectable: $(R(c, "selectable", d)),
      draggable: $(R(c, "draggable", d)),
      code: $(R(c, "code", d)),
      whitespace: $(R(c, "whitespace", d)),
      linebreakReplacement: $(R(c, "linebreakReplacement", d)),
      defining: $(R(c, "defining", d)),
      isolating: $(R(c, "isolating", d)),
      attrs: Object.fromEntries(u.map((b) => {
        var E;
        return [b.name, { default: (E = b == null ? void 0 : b.attribute) === null || E === void 0 ? void 0 : E.default }];
      }))
    }), m = $(R(c, "parseHTML", d));
    m && (h.parseDOM = m.map((b) => Pc(b, u)));
    const g = R(c, "renderHTML", d);
    g && (h.toDOM = (b) => g({
      node: b,
      HTMLAttributes: tl(b, u)
    }));
    const y = R(c, "renderText", d);
    return y && (h.toText = y), [c.name, h];
  })), a = Object.fromEntries(s.map((c) => {
    const u = r.filter((y) => y.type === c.name), d = {
      name: c.name,
      options: c.options,
      storage: c.storage,
      editor: e
    }, f = n.reduce((y, b) => {
      const E = R(b, "extendMarkSchema", d);
      return {
        ...y,
        ...E ? E(c) : {}
      };
    }, {}), h = Bc({
      ...f,
      inclusive: $(R(c, "inclusive", d)),
      excludes: $(R(c, "excludes", d)),
      group: $(R(c, "group", d)),
      spanning: $(R(c, "spanning", d)),
      code: $(R(c, "code", d)),
      attrs: Object.fromEntries(u.map((y) => {
        var b;
        return [y.name, { default: (b = y == null ? void 0 : y.attribute) === null || b === void 0 ? void 0 : b.default }];
      }))
    }), m = $(R(c, "parseHTML", d));
    m && (h.parseDOM = m.map((y) => Pc(y, u)));
    const g = R(c, "renderHTML", d);
    return g && (h.toDOM = (y) => g({
      mark: y,
      HTMLAttributes: tl(y, u)
    })), [c.name, h];
  }));
  return new Yu({
    topNode: o,
    nodes: l,
    marks: a
  });
}
function mo(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function _c(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function $l(n, e) {
  const t = En.fromSchema(e).serializeFragment(n), i = document.implementation.createHTMLDocument().createElement("div");
  return i.appendChild(t), i.innerHTML;
}
const Zg = (n, e = 500) => {
  let t = "";
  const r = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, r - e), r, (i, s, o, l) => {
    var a, c;
    const u = ((c = (a = i.type.spec).toText) === null || c === void 0 ? void 0 : c.call(a, {
      node: i,
      pos: s,
      parent: o,
      index: l
    })) || i.textContent || "%leaf%";
    t += i.isAtom && !i.isText ? u : u.slice(0, Math.max(0, r - s));
  }), t;
};
function Vl(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
class Os {
  constructor(e) {
    this.find = e.find, this.handler = e.handler;
  }
}
const ey = (n, e) => {
  if (Vl(e))
    return e.exec(n);
  const t = e(n);
  if (!t)
    return null;
  const r = [t.text];
  return r.index = t.index, r.input = n, r.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r.push(t.replaceWith)), r;
};
function ui(n) {
  var e;
  const { editor: t, from: r, to: i, text: s, rules: o, plugin: l } = n, { view: a } = t;
  if (a.composing)
    return !1;
  const c = a.state.doc.resolve(r);
  if (
    // check for code node
    c.parent.type.spec.code || !((e = c.nodeBefore || c.nodeAfter) === null || e === void 0) && e.marks.find((f) => f.type.spec.code)
  )
    return !1;
  let u = !1;
  const d = Zg(c) + s;
  return o.forEach((f) => {
    if (u)
      return;
    const h = ey(d, f.find);
    if (!h)
      return;
    const m = a.state.tr, g = As({
      state: a.state,
      transaction: m
    }), y = {
      from: r - (h[0].length - s.length),
      to: i
    }, { commands: b, chain: E, can: C } = new Ms({
      editor: t,
      state: g
    });
    f.handler({
      state: g,
      range: y,
      match: h,
      commands: b,
      chain: E,
      can: C
    }) === null || !m.steps.length || (m.setMeta(l, {
      transform: m,
      from: r,
      to: i,
      text: s
    }), a.dispatch(m), u = !0);
  }), u;
}
function ty(n) {
  const { editor: e, rules: t } = n, r = new me({
    state: {
      init() {
        return null;
      },
      apply(i, s, o) {
        const l = i.getMeta(r);
        if (l)
          return l;
        const a = i.getMeta("applyInputRules");
        return !!a && setTimeout(() => {
          let { text: u } = a;
          typeof u == "string" ? u = u : u = $l(x.from(u), o.schema);
          const { from: d } = a, f = d + u.length;
          ui({
            editor: e,
            from: d,
            to: f,
            text: u,
            rules: t,
            plugin: r
          });
        }), i.selectionSet || i.docChanged ? null : s;
      }
    },
    props: {
      handleTextInput(i, s, o, l) {
        return ui({
          editor: e,
          from: s,
          to: o,
          text: l,
          rules: t,
          plugin: r
        });
      },
      handleDOMEvents: {
        compositionend: (i) => (setTimeout(() => {
          const { $cursor: s } = i.state.selection;
          s && ui({
            editor: e,
            from: s.pos,
            to: s.pos,
            text: "",
            rules: t,
            plugin: r
          });
        }), !1)
      },
      // add support for input rules to trigger on enter
      // this is useful for example for code blocks
      handleKeyDown(i, s) {
        if (s.key !== "Enter")
          return !1;
        const { $cursor: o } = i.state.selection;
        return o ? ui({
          editor: e,
          from: o.pos,
          to: o.pos,
          text: `
`,
          rules: t,
          plugin: r
        }) : !1;
      }
    },
    // @ts-ignore
    isInputRules: !0
  });
  return r;
}
function ny(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function di(n) {
  return ny(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Ns(n, e) {
  const t = { ...n };
  return di(n) && di(e) && Object.keys(e).forEach((r) => {
    di(e[r]) && di(n[r]) ? t[r] = Ns(n[r], e[r]) : t[r] = e[r];
  }), t;
}
class Ke {
  constructor(e = {}) {
    this.type = "mark", this.name = "mark", this.parent = null, this.child = null, this.config = {
      name: this.name,
      defaultOptions: {}
    }, this.config = {
      ...this.config,
      ...e
    }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = $(R(this, "addOptions", {
      name: this.name
    }))), this.storage = $(R(this, "addStorage", {
      name: this.name,
      options: this.options
    })) || {};
  }
  static create(e = {}) {
    return new Ke(e);
  }
  configure(e = {}) {
    const t = this.extend({
      ...this.config,
      addOptions: () => Ns(this.options, e)
    });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new Ke(e);
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = $(R(t, "addOptions", {
      name: t.name
    })), t.storage = $(R(t, "addStorage", {
      name: t.name,
      options: t.options
    })), t;
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!!!o.find((c) => (c == null ? void 0 : c.type.name) === t.name))
        return !1;
      const a = o.find((c) => (c == null ? void 0 : c.type.name) === t.name);
      return a && r.removeStoredMark(a), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
    }
    return !1;
  }
}
function ry(n) {
  return typeof n == "number";
}
class mf {
  constructor(e) {
    this.find = e.find, this.handler = e.handler;
  }
}
const iy = (n, e, t) => {
  if (Vl(e))
    return [...n.matchAll(e)];
  const r = e(n, t);
  return r ? r.map((i) => {
    const s = [i.text];
    return s.index = i.index, s.input = n, s.data = i.data, i.replaceWith && (i.text.includes(i.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(i.replaceWith)), s;
  }) : [];
};
function sy(n) {
  const { editor: e, state: t, from: r, to: i, rule: s, pasteEvent: o, dropEvent: l } = n, { commands: a, chain: c, can: u } = new Ms({
    editor: e,
    state: t
  }), d = [];
  return t.doc.nodesBetween(r, i, (h, m) => {
    if (!h.isTextblock || h.type.spec.code)
      return;
    const g = Math.max(r, m), y = Math.min(i, m + h.content.size), b = h.textBetween(g - m, y - m, void 0, "￼");
    iy(b, s.find, o).forEach((C) => {
      if (C.index === void 0)
        return;
      const L = g + C.index + 1, I = L + C[0].length, V = {
        from: t.tr.mapping.map(L),
        to: t.tr.mapping.map(I)
      }, K = s.handler({
        state: t,
        range: V,
        match: C,
        commands: a,
        chain: c,
        can: u,
        pasteEvent: o,
        dropEvent: l
      });
      d.push(K);
    });
  }), d.every((h) => h !== null);
}
let fi = null;
const oy = (n) => {
  var e;
  const t = new ClipboardEvent("paste", {
    clipboardData: new DataTransfer()
  });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function ly(n) {
  const { editor: e, rules: t } = n;
  let r = null, i = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, l;
  try {
    l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    l = null;
  }
  const a = ({ state: u, from: d, to: f, rule: h, pasteEvt: m }) => {
    const g = u.tr, y = As({
      state: u,
      transaction: g
    });
    if (!(!sy({
      editor: e,
      state: y,
      from: Math.max(d - 1, 0),
      to: f.b - 1,
      rule: h,
      pasteEvent: m,
      dropEvent: l
    }) || !g.steps.length)) {
      try {
        l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        l = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, g;
    }
  };
  return t.map((u) => new me({
    // we register a global drag handler to track the current drag source element
    view(d) {
      const f = (m) => {
        var g;
        r = !((g = d.dom.parentElement) === null || g === void 0) && g.contains(m.target) ? d.dom.parentElement : null, r && (fi = e);
      }, h = () => {
        fi && (fi = null);
      };
      return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), {
        destroy() {
          window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
        }
      };
    },
    props: {
      handleDOMEvents: {
        drop: (d, f) => {
          if (s = r === d.dom.parentElement, l = f, !s) {
            const h = fi;
            h != null && h.isEditable && setTimeout(() => {
              const m = h.state.selection;
              m && h.commands.deleteRange({ from: m.from, to: m.to });
            }, 10);
          }
          return !1;
        },
        paste: (d, f) => {
          var h;
          const m = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
          return o = f, i = !!(m != null && m.includes("data-pm-slice")), !1;
        }
      }
    },
    appendTransaction: (d, f, h) => {
      const m = d[0], g = m.getMeta("uiEvent") === "paste" && !i, y = m.getMeta("uiEvent") === "drop" && !s, b = m.getMeta("applyPasteRules"), E = !!b;
      if (!g && !y && !E)
        return;
      if (E) {
        let { text: I } = b;
        typeof I == "string" ? I = I : I = $l(x.from(I), h.schema);
        const { from: V } = b, K = V + I.length, v = oy(I);
        return a({
          rule: u,
          state: h,
          from: V,
          to: { b: K },
          pasteEvt: v
        });
      }
      const C = f.doc.content.findDiffStart(h.doc.content), L = f.doc.content.findDiffEnd(h.doc.content);
      if (!(!ry(C) || !L || C === L.b))
        return a({
          rule: u,
          state: h,
          from: C,
          to: L,
          pasteEvt: o
        });
    }
  }));
}
function ay(n) {
  const e = n.filter((t, r) => n.indexOf(t) !== r);
  return Array.from(new Set(e));
}
class Hn {
  constructor(e, t) {
    this.splittableMarks = [], this.editor = t, this.extensions = Hn.resolve(e), this.schema = Qg(this.extensions, t), this.setupExtensions();
  }
  /**
   * Returns a flattened and sorted extension list while
   * also checking for duplicated extensions and warns the user.
   * @param extensions An array of Tiptap extensions
   * @returns An flattened and sorted array of Tiptap extensions
   */
  static resolve(e) {
    const t = Hn.sort(Hn.flatten(e)), r = ay(t.map((i) => i.name));
    return r.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${r.map((i) => `'${i}'`).join(", ")}]. This can lead to issues.`), t;
  }
  /**
   * Create a flattened array of extensions by traversing the `addExtensions` field.
   * @param extensions An array of Tiptap extensions
   * @returns A flattened array of Tiptap extensions
   */
  static flatten(e) {
    return e.map((t) => {
      const r = {
        name: t.name,
        options: t.options,
        storage: t.storage
      }, i = R(t, "addExtensions", r);
      return i ? [t, ...this.flatten(i())] : t;
    }).flat(10);
  }
  /**
   * Sort extensions by priority.
   * @param extensions An array of Tiptap extensions
   * @returns A sorted array of Tiptap extensions by priority
   */
  static sort(e) {
    return e.sort((r, i) => {
      const s = R(r, "priority") || 100, o = R(i, "priority") || 100;
      return s > o ? -1 : s < o ? 1 : 0;
    });
  }
  /**
   * Get all commands from the extensions.
   * @returns An object with all commands where the key is the command name and the value is the command function
   */
  get commands() {
    return this.extensions.reduce((e, t) => {
      const r = {
        name: t.name,
        options: t.options,
        storage: t.storage,
        editor: this.editor,
        type: mo(t.name, this.schema)
      }, i = R(t, "addCommands", r);
      return i ? {
        ...e,
        ...i()
      } : e;
    }, {});
  }
  /**
   * Get all registered Prosemirror plugins from the extensions.
   * @returns An array of Prosemirror plugins
   */
  get plugins() {
    const { editor: e } = this, t = Hn.sort([...this.extensions].reverse()), r = [], i = [], s = t.map((o) => {
      const l = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e,
        type: mo(o.name, this.schema)
      }, a = [], c = R(o, "addKeyboardShortcuts", l);
      let u = {};
      if (o.type === "mark" && R(o, "exitable", l) && (u.ArrowRight = () => Ke.handleExit({ editor: e, mark: o })), c) {
        const g = Object.fromEntries(Object.entries(c()).map(([y, b]) => [y, () => b({ editor: e })]));
        u = { ...u, ...g };
      }
      const d = vg(u);
      a.push(d);
      const f = R(o, "addInputRules", l);
      _c(o, e.options.enableInputRules) && f && r.push(...f());
      const h = R(o, "addPasteRules", l);
      _c(o, e.options.enablePasteRules) && h && i.push(...h());
      const m = R(o, "addProseMirrorPlugins", l);
      if (m) {
        const g = m();
        a.push(...g);
      }
      return a;
    }).flat();
    return [
      ty({
        editor: e,
        rules: r
      }),
      ...ly({
        editor: e,
        rules: i
      }),
      ...s
    ];
  }
  /**
   * Get all attributes from the extensions.
   * @returns An array of attributes
   */
  get attributes() {
    return hf(this.extensions);
  }
  /**
   * Get all node views from the extensions.
   * @returns An object with all node views where the key is the node name and the value is the node view function
   */
  get nodeViews() {
    const { editor: e } = this, { nodeExtensions: t } = vs(this.extensions);
    return Object.fromEntries(t.filter((r) => !!R(r, "addNodeView")).map((r) => {
      const i = this.attributes.filter((a) => a.type === r.name), s = {
        name: r.name,
        options: r.options,
        storage: r.storage,
        editor: e,
        type: Ae(r.name, this.schema)
      }, o = R(r, "addNodeView", s);
      if (!o)
        return [];
      const l = (a, c, u, d, f) => {
        const h = tl(a, i);
        return o()({
          // pass-through
          node: a,
          view: c,
          getPos: u,
          decorations: d,
          innerDecorations: f,
          // tiptap-specific
          editor: e,
          extension: r,
          HTMLAttributes: h
        });
      };
      return [r.name, l];
    }));
  }
  /**
   * Go through all extensions, create extension storages & setup marks
   * & bind editor event listener.
   */
  setupExtensions() {
    this.extensions.forEach((e) => {
      var t;
      this.editor.extensionStorage[e.name] = e.storage;
      const r = {
        name: e.name,
        options: e.options,
        storage: e.storage,
        editor: this.editor,
        type: mo(e.name, this.schema)
      };
      e.type === "mark" && (!((t = $(R(e, "keepOnSplit", r))) !== null && t !== void 0) || t) && this.splittableMarks.push(e.name);
      const i = R(e, "onBeforeCreate", r), s = R(e, "onCreate", r), o = R(e, "onUpdate", r), l = R(e, "onSelectionUpdate", r), a = R(e, "onTransaction", r), c = R(e, "onFocus", r), u = R(e, "onBlur", r), d = R(e, "onDestroy", r);
      i && this.editor.on("beforeCreate", i), s && this.editor.on("create", s), o && this.editor.on("update", o), l && this.editor.on("selectionUpdate", l), a && this.editor.on("transaction", a), c && this.editor.on("focus", c), u && this.editor.on("blur", u), d && this.editor.on("destroy", d);
    });
  }
}
class pe {
  constructor(e = {}) {
    this.type = "extension", this.name = "extension", this.parent = null, this.child = null, this.config = {
      name: this.name,
      defaultOptions: {}
    }, this.config = {
      ...this.config,
      ...e
    }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = $(R(this, "addOptions", {
      name: this.name
    }))), this.storage = $(R(this, "addStorage", {
      name: this.name,
      options: this.options
    })) || {};
  }
  static create(e = {}) {
    return new pe(e);
  }
  configure(e = {}) {
    const t = this.extend({
      ...this.config,
      addOptions: () => Ns(this.options, e)
    });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new pe({ ...this.config, ...e });
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = $(R(t, "addOptions", {
      name: t.name
    })), t.storage = $(R(t, "addStorage", {
      name: t.name,
      options: t.options
    })), t;
  }
}
function gf(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, c, u, d) => {
    var f;
    a.isBlock && c > r && (l += s);
    const h = o == null ? void 0 : o[a.type.name];
    if (h)
      return u && (l += h({
        node: a,
        pos: c,
        parent: u,
        index: d,
        range: e
      })), !1;
    a.isText && (l += (f = a == null ? void 0 : a.text) === null || f === void 0 ? void 0 : f.slice(Math.max(r, c) - c, i - c));
  }), l;
}
function yf(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
const cy = pe.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return {
      blockSeparator: void 0
    };
  },
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("clipboardTextSerializer"),
        props: {
          clipboardTextSerializer: () => {
            const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, { ranges: s } = i, o = Math.min(...s.map((u) => u.$from.pos)), l = Math.max(...s.map((u) => u.$to.pos)), a = yf(t);
            return gf(r, { from: o, to: l }, {
              ...this.options.blockSeparator !== void 0 ? { blockSeparator: this.options.blockSeparator } : {},
              textSerializers: a
            });
          }
        }
      })
    ];
  }
}), uy = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  var t;
  n.isDestroyed || (e.dom.blur(), (t = window == null ? void 0 : window.getSelection()) === null || t === void 0 || t.removeAllRanges());
}), !0), dy = (n = !1) => ({ commands: e }) => e.setContent("", n), fy = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: s, $to: o }) => {
    n.doc.nodesBetween(s.pos, o.pos, (l, a) => {
      if (l.type.isText)
        return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(a)), f = c.resolve(u.map(a + l.nodeSize)), h = d.blockRange(f);
      if (!h)
        return;
      const m = Xn(h);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, hy = (n) => (e) => n(e), py = () => ({ state: n, dispatch: e }) => cf(n, e), my = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, s = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const o = r.mapping.map(e);
  return r.insert(o, s.content), r.setSelection(new P(r.doc.resolve(Math.max(o - 1, 0)))), !0;
}, gy = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0)
    return !1;
  const i = n.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1)
    if (i.node(s).type === r.type) {
      if (e) {
        const l = i.before(s), a = i.after(s);
        n.delete(l, a).scrollIntoView();
      }
      return !0;
    }
  return !1;
}, yy = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Ae(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1)
    if (s.node(o).type === i) {
      if (r) {
        const a = s.before(o), c = s.after(o);
        e.delete(a, c).scrollIntoView();
      }
      return !0;
    }
  return !1;
}, by = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, ky = () => ({ state: n, dispatch: e }) => Bl(n, e), Sy = () => ({ commands: n }) => n.keyboardShortcut("Enter"), wy = () => ({ state: n, dispatch: e }) => Ig(n, e);
function $i(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Vl(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function bf(n, e, t = {}) {
  return n.find((r) => r.type === e && $i(
    // Only check equality for the attributes that are provided
    Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])),
    t
  ));
}
function zc(n, e, t = {}) {
  return !!bf(n, e, t);
}
function Wl(n, e, t) {
  var r;
  if (!n || !e)
    return;
  let i = n.parent.childAfter(n.parentOffset);
  if ((!i.node || !i.node.marks.some((u) => u.type === e)) && (i = n.parent.childBefore(n.parentOffset)), !i.node || !i.node.marks.some((u) => u.type === e) || (t = t || ((r = i.node.marks[0]) === null || r === void 0 ? void 0 : r.attrs), !bf([...i.node.marks], e, t)))
    return;
  let o = i.index, l = n.start() + i.offset, a = o + 1, c = l + i.node.nodeSize;
  for (; o > 0 && zc([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, l -= n.parent.child(o).nodeSize;
  for (; a < n.parent.childCount && zc([...n.parent.child(a).marks], e, t); )
    c += n.parent.child(a).nodeSize, a += 1;
  return {
    from: l,
    to: c
  };
}
function tn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n])
      throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const xy = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const s = tn(n, r.schema), { doc: o, selection: l } = t, { $from: a, from: c, to: u } = l;
  if (i) {
    const d = Wl(a, s, e);
    if (d && d.from <= c && d.to >= u) {
      const f = P.create(o, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Cy = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1)
    if (t[r](e))
      return !0;
  return !1;
};
function kf(n) {
  return n instanceof P;
}
function hn(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Sf(n, e = null) {
  if (!e)
    return null;
  const t = H.atStart(n), r = H.atEnd(n);
  if (e === "start" || e === !0)
    return t;
  if (e === "end")
    return r;
  const i = t.from, s = r.to;
  return e === "all" ? P.create(n, hn(0, i, s), hn(n.content.size, i, s)) : P.create(n, hn(e, i, s), hn(e, i, s));
}
function Fc() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function Vi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Ty() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Ey = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: s }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const o = () => {
    (Vi() || Fc()) && r.dom.focus(), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), Ty() && !Vi() && !Fc() && r.dom.focus({ preventScroll: !0 }));
    });
  };
  if (r.hasFocus() && n === null || n === !1)
    return !0;
  if (s && n === null && !kf(t.state.selection))
    return o(), !0;
  const l = Sf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return s && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), o()), !0;
}, Ay = (n, e) => (t) => n.every((r, i) => e(r, { ...t, index: i })), My = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({ from: t.selection.from, to: t.selection.to }, n, e), wf = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && wf(r);
  }
  return n;
};
function hi(n) {
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return wf(t);
}
function zr(n, e, t) {
  if (n instanceof Kt || n instanceof x)
    return n;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const r = typeof n == "object" && n !== null, i = typeof n == "string";
  if (r)
    try {
      if (Array.isArray(n) && n.length > 0)
        return x.fromArray(n.map((l) => e.nodeFromJSON(l)));
      const o = e.nodeFromJSON(n);
      return t.errorOnInvalidContent && o.check(), o;
    } catch (s) {
      if (t.errorOnInvalidContent)
        throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
      return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), zr("", e, t);
    }
  if (i) {
    if (t.errorOnInvalidContent) {
      let o = !1, l = "";
      const a = new Yu({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        // Prosemirror's schemas are executed such that: the last to execute, matches last
        // This means that we can add a catch-all node at the end of the schema to catch any content that we don't know how to handle
        nodes: e.spec.nodes.append({
          __tiptap__private__unknown__catch__all__node: {
            content: "inline*",
            group: "block",
            parseDOM: [
              {
                tag: "*",
                getAttrs: (c) => (o = !0, l = typeof c == "string" ? c : c.outerHTML, null)
              }
            ]
          }
        })
      });
      if (t.slice ? qt.fromSchema(a).parseSlice(hi(n), t.parseOptions) : qt.fromSchema(a).parse(hi(n), t.parseOptions), t.errorOnInvalidContent && o)
        throw new Error("[tiptap error]: Invalid HTML content", { cause: new Error(`Invalid element found: ${l}`) });
    }
    const s = qt.fromSchema(e);
    return t.slice ? s.parseSlice(hi(n), t.parseOptions).content : s.parse(hi(n), t.parseOptions);
  }
  return zr("", e, t);
}
function vy(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e)
    return;
  const i = n.steps[r];
  if (!(i instanceof ye || i instanceof Te))
    return;
  const s = n.mapping.maps[r];
  let o = 0;
  s.forEach((l, a, c, u) => {
    o === 0 && (o = u);
  }), n.setSelection(H.near(n.doc.resolve(o), t));
}
const Oy = (n) => !("type" in n), Ny = (n, e, t) => ({ tr: r, dispatch: i, editor: s }) => {
  var o;
  if (i) {
    t = {
      parseOptions: s.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (y) => {
      s.emit("contentError", {
        editor: s,
        error: y,
        disableCollaboration: () => {
          s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError)
      try {
        zr(e, s.schema, {
          parseOptions: c,
          errorOnInvalidContent: !0
        });
      } catch (y) {
        a(y);
      }
    try {
      l = zr(e, s.schema, {
        parseOptions: c,
        errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck
      });
    } catch (y) {
      return a(y), !1;
    }
    let { from: u, to: d } = typeof n == "number" ? { from: n, to: n } : { from: n.from, to: n.to }, f = !0, h = !0;
    if ((Oy(l) ? l : [l]).forEach((y) => {
      y.check(), f = f ? y.isText && y.marks.length === 0 : !1, h = h ? y.isBlock : !1;
    }), u === d && h) {
      const { parent: y } = r.doc.resolve(u);
      y.isTextblock && !y.type.spec.code && !y.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f) {
      if (Array.isArray(e))
        g = e.map((y) => y.text || "").join("");
      else if (e instanceof x) {
        let y = "";
        e.forEach((b) => {
          b.text && (y += b.text);
        }), g = y;
      } else typeof e == "object" && e && e.text ? g = e.text : g = e;
      r.insertText(g, u, d);
    } else
      g = l, r.replaceWith(u, d, g);
    t.updateSelection && vy(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", { from: u, text: g }), t.applyPasteRules && r.setMeta("applyPasteRules", { from: u, text: g });
  }
  return !0;
}, Ry = () => ({ state: n, dispatch: e }) => Rg(n, e), Ly = () => ({ state: n, dispatch: e }) => Lg(n, e), Dy = () => ({ state: n, dispatch: e }) => tf(n, e), Iy = () => ({ state: n, dispatch: e }) => of(n, e), Py = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Ss(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, By = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Ss(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, _y = () => ({ state: n, dispatch: e }) => Og(n, e), zy = () => ({ state: n, dispatch: e }) => Ng(n, e);
function xf() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Fy(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, s, o;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a))
      o = !0;
    else if (/^a(lt)?$/i.test(a))
      r = !0;
    else if (/^(c|ctrl|control)$/i.test(a))
      i = !0;
    else if (/^s(hift)?$/i.test(a))
      s = !0;
    else if (/^mod$/i.test(a))
      Vi() || xf() ? o = !0 : i = !0;
    else
      throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const Hy = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const s = Fy(n).split(/-(?!$)/), o = s.find((c) => !["Alt", "Ctrl", "Meta", "Shift"].includes(c)), l = new KeyboardEvent("keydown", {
    key: o === "Space" ? " " : o,
    altKey: s.includes("Alt"),
    ctrlKey: s.includes("Ctrl"),
    metaKey: s.includes("Meta"),
    shiftKey: s.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), a = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (c) => c(t, l));
  });
  return a == null || a.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function Fr(n, e, t = {}) {
  const { from: r, to: i, empty: s } = n.selection, o = e ? Ae(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (d, f) => {
    if (d.isText)
      return;
    const h = Math.max(r, f), m = Math.min(i, f + d.nodeSize);
    l.push({
      node: d,
      from: h,
      to: m
    });
  });
  const a = i - r, c = l.filter((d) => o ? o.name === d.node.type.name : !0).filter((d) => $i(d.node.attrs, t, { strict: !1 }));
  return s ? !!c.length : c.reduce((d, f) => d + f.to - f.from, 0) >= a;
}
const $y = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Ae(n, t.schema);
  return Fr(t, i, e) ? Dg(t, r) : !1;
}, Vy = () => ({ state: n, dispatch: e }) => uf(n, e), Wy = (n) => ({ state: e, dispatch: t }) => {
  const r = Ae(n, e.schema);
  return jg(r)(e, t);
}, Uy = () => ({ state: n, dispatch: e }) => af(n, e);
function Rs(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Hc(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const jy = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const l = Rs(typeof n == "string" ? n : n.name, r.schema);
  return l ? (l === "node" && (s = Ae(n, r.schema)), l === "mark" && (o = tn(n, r.schema)), i && t.selection.ranges.forEach((a) => {
    r.doc.nodesBetween(a.$from.pos, a.$to.pos, (c, u) => {
      s && s === c.type && t.setNodeMarkup(u, void 0, Hc(c.attrs, e)), o && c.marks.length && c.marks.forEach((d) => {
        o === d.type && t.addMark(u, u + c.nodeSize, o.create(Hc(d.attrs, e)));
      });
    });
  }), !0) : !1;
}, Ky = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), qy = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Je(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Gy = () => ({ state: n, dispatch: e }) => rf(n, e), Jy = () => ({ state: n, dispatch: e }) => lf(n, e), Yy = () => ({ state: n, dispatch: e }) => _g(n, e), Xy = () => ({ state: n, dispatch: e }) => Hg(n, e), Qy = () => ({ state: n, dispatch: e }) => Fg(n, e);
function nl(n, e, t = {}, r = {}) {
  return zr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Zy = (n, e = !1, t = {}, r = {}) => ({ editor: i, tr: s, dispatch: o, commands: l }) => {
  var a, c;
  const { doc: u } = s;
  if (t.preserveWhitespace !== "full") {
    const d = nl(n, i.schema, t, {
      errorOnInvalidContent: (a = r.errorOnInvalidContent) !== null && a !== void 0 ? a : i.options.enableContentCheck
    });
    return o && s.replaceWith(0, u.content.size, d).setMeta("preventUpdate", !e), !0;
  }
  return o && s.setMeta("preventUpdate", !e), l.insertContentAt({ from: 0, to: u.content.size }, n, {
    parseOptions: t,
    errorOnInvalidContent: (c = r.errorOnInvalidContent) !== null && c !== void 0 ? c : i.options.enableContentCheck
  });
};
function Cf(n, e) {
  const t = tn(e, n.schema), { from: r, to: i, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    o.push(...a.marks);
  });
  const l = o.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function eb(n, e) {
  const t = new Cl(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function tb(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
function nb(n, e, t) {
  const r = [];
  return n.nodesBetween(e.from, e.to, (i, s) => {
    t(i) && r.push({
      node: i,
      pos: s
    });
  }), r;
}
function Tf(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const r = n.node(t);
    if (e(r))
      return {
        pos: t > 0 ? n.before(t) : 0,
        start: n.start(t),
        depth: t,
        node: r
      };
  }
}
function Ul(n) {
  return (e) => Tf(e.$from, n);
}
function rb(n, e) {
  const t = {
    from: 0,
    to: n.content.size
  };
  return gf(n, t, e);
}
function ib(n, e) {
  const t = Ae(e, n.schema), { from: r, to: i } = n.selection, s = [];
  n.doc.nodesBetween(r, i, (l) => {
    s.push(l);
  });
  const o = s.reverse().find((l) => l.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function Ef(n, e) {
  const t = Rs(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? ib(n, e) : t === "mark" ? Cf(n, e) : {};
}
function sb(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function ob(n) {
  const e = sb(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((s, o) => o !== r).some((s) => t.oldRange.from >= s.oldRange.from && t.oldRange.to <= s.oldRange.to && t.newRange.from >= s.newRange.from && t.newRange.to <= s.newRange.to));
}
function lb(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, s) => {
    const o = [];
    if (i.ranges.length)
      i.forEach((l, a) => {
        o.push({ from: l, to: a });
      });
    else {
      const { from: l, to: a } = t[s];
      if (l === void 0 || a === void 0)
        return;
      o.push({ from: l, to: a });
    }
    o.forEach(({ from: l, to: a }) => {
      const c = e.slice(s).map(l, -1), u = e.slice(s).map(a), d = e.invert().map(c, -1), f = e.invert().map(u);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), ob(r);
}
function jl(n, e, t) {
  const r = [];
  return n === e ? t.resolve(n).marks().forEach((i) => {
    const s = t.resolve(n), o = Wl(s, i.type);
    o && r.push({
      mark: i,
      ...o
    });
  }) : t.nodesBetween(n, e, (i, s) => {
    !i || (i == null ? void 0 : i.nodeSize) === void 0 || r.push(...i.marks.map((o) => ({
      from: s,
      to: s + i.nodeSize,
      mark: o
    })));
  }), r;
}
function Ei(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((s) => s.type === e && s.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function rl(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, s = e ? tn(e, n.schema) : null;
  if (r)
    return !!(n.storedMarks || n.selection.$from.marks()).filter((d) => s ? s.name === d.type.name : !0).find((d) => $i(d.attrs, t, { strict: !1 }));
  let o = 0;
  const l = [];
  if (i.forEach(({ $from: d, $to: f }) => {
    const h = d.pos, m = f.pos;
    n.doc.nodesBetween(h, m, (g, y) => {
      if (!g.isText && !g.marks.length)
        return;
      const b = Math.max(h, y), E = Math.min(m, y + g.nodeSize), C = E - b;
      o += C, l.push(...g.marks.map((L) => ({
        mark: L,
        from: b,
        to: E
      })));
    });
  }), o === 0)
    return !1;
  const a = l.filter((d) => s ? s.name === d.mark.type.name : !0).filter((d) => $i(d.mark.attrs, t, { strict: !1 })).reduce((d, f) => d + f.to - f.from, 0), c = l.filter((d) => s ? d.mark.type !== s && d.mark.type.excludes(s) : !0).reduce((d, f) => d + f.to - f.from, 0);
  return (a > 0 ? a + c : a) >= o;
}
function ab(n, e, t = {}) {
  if (!e)
    return Fr(n, null, t) || rl(n, null, t);
  const r = Rs(e, n.schema);
  return r === "node" ? Fr(n, e, t) : r === "mark" ? rl(n, e, t) : !1;
}
function $c(n, e) {
  const { nodeExtensions: t } = vs(e), r = t.find((o) => o.name === n);
  if (!r)
    return !1;
  const i = {
    name: r.name,
    options: r.options,
    storage: r.storage
  }, s = $(R(r, "group", i));
  return typeof s != "string" ? !1 : s.split(" ").includes("list");
}
function Ls(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  var r;
  if (t) {
    if (n.type.name === "hardBreak")
      return !0;
    if (n.isText)
      return /^\s*$/m.test((r = n.text) !== null && r !== void 0 ? r : "");
  }
  if (n.isText)
    return !n.text;
  if (n.isAtom || n.isLeaf)
    return !1;
  if (n.content.childCount === 0)
    return !0;
  if (e) {
    let i = !0;
    return n.content.forEach((s) => {
      i !== !1 && (Ls(s, { ignoreWhitespace: t, checkChildren: e }) || (i = !1));
    }), i;
  }
  return !1;
}
function cb(n) {
  return n instanceof D;
}
function ub(n, e, t) {
  var r;
  const { selection: i } = e;
  let s = null;
  if (kf(i) && (s = i.$cursor), s) {
    const l = (r = n.storedMarks) !== null && r !== void 0 ? r : s.marks();
    return !!t.isInSet(l) || !l.some((a) => a.type.excludes(t));
  }
  const { ranges: o } = i;
  return o.some(({ $from: l, $to: a }) => {
    let c = l.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(l.pos, a.pos, (u, d, f) => {
      if (c)
        return !1;
      if (u.isInline) {
        const h = !f || f.type.allowsMarkType(t), m = !!t.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(t));
        c = h && m;
      }
      return !c;
    }), c;
  });
}
const db = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: s } = t, { empty: o, ranges: l } = s, a = tn(n, r.schema);
  if (i)
    if (o) {
      const c = Cf(r, a);
      t.addStoredMark(a.create({
        ...c,
        ...e
      }));
    } else
      l.forEach((c) => {
        const u = c.$from.pos, d = c.$to.pos;
        r.doc.nodesBetween(u, d, (f, h) => {
          const m = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
          f.marks.find((b) => b.type === a) ? f.marks.forEach((b) => {
            a === b.type && t.addMark(m, g, a.create({
              ...b.attrs,
              ...e
            }));
          }) : t.addMark(m, g, a.create(e));
        });
      });
  return ub(r, t, a);
}, fb = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), hb = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const s = Ae(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? i().command(({ commands: l }) => Ic(s, { ...o, ...e })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Ic(s, { ...o, ...e })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, pb = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = hn(n, 0, r.content.size), s = D.create(r, i);
    e.setSelection(s);
  }
  return !0;
}, mb = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: s } = typeof n == "number" ? { from: n, to: n } : n, o = P.atStart(r).from, l = P.atEnd(r).to, a = hn(i, o, l), c = hn(s, o, l), u = P.create(r, a, c);
    e.setSelection(u);
  }
  return !0;
}, gb = (n) => ({ state: e, dispatch: t }) => {
  const r = Ae(n, e.schema);
  return Gg(r)(e, t);
};
function Vc(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const yb = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: s, doc: o } = e, { $from: l, $to: a } = s, c = i.extensionManager.attributes, u = Ei(c, l.node().type.name, l.node().attrs);
  if (s instanceof D && s.node.isBlock)
    return !l.parentOffset || !Lt(o, l.pos) ? !1 : (r && (n && Vc(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock)
    return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : tb(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [
    {
      type: f,
      attrs: u
    }
  ] : void 0, m = Lt(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && Lt(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [
    {
      type: f,
      attrs: u
    }
  ] : void 0), r) {
    if (m && (s instanceof P && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const g = e.mapping.map(l.before()), y = e.doc.resolve(g);
      l.node(-1).canReplaceWith(y.index(), y.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && Vc(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, bb = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: s }) => {
  var o;
  const l = Ae(n, r.schema), { $from: a, $to: c } = r.selection, u = r.selection.node;
  if (u && u.isBlock || a.depth < 2 || !a.sameParent(c))
    return !1;
  const d = a.node(-1);
  if (d.type !== l)
    return !1;
  const f = s.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== l || a.index(-2) !== a.node(-2).childCount - 1)
      return !1;
    if (i) {
      let b = x.empty;
      const E = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let v = a.depth - E; v >= a.depth - 3; v -= 1)
        b = x.from(a.node(v).copy(b));
      const C = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, L = {
        ...Ei(f, a.node().type.name, a.node().attrs),
        ...e
      }, I = ((o = l.contentMatch.defaultType) === null || o === void 0 ? void 0 : o.createAndFill(L)) || void 0;
      b = b.append(x.from(l.createAndFill(null, I) || void 0));
      const V = a.before(a.depth - (E - 1));
      t.replace(V, a.after(-C), new O(b, 4 - E, 0));
      let K = -1;
      t.doc.nodesBetween(V, t.doc.content.size, (v, U) => {
        if (K > -1)
          return !1;
        v.isTextblock && v.content.size === 0 && (K = U + 1);
      }), K > -1 && t.setSelection(P.near(t.doc.resolve(K))), t.scrollIntoView();
    }
    return !0;
  }
  const h = c.pos === a.end() ? d.contentMatchAt(0).defaultType : null, m = {
    ...Ei(f, d.type.name, d.attrs),
    ...e
  }, g = {
    ...Ei(f, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, c.pos);
  const y = h ? [
    { type: l, attrs: m },
    { type: h, attrs: g }
  ] : [{ type: l, attrs: m }];
  if (!Lt(t.doc, a.pos, 2))
    return !1;
  if (i) {
    const { selection: b, storedMarks: E } = r, { splittableMarks: C } = s.extensionManager, L = E || b.$to.parentOffset && b.$from.marks();
    if (t.split(a.pos, 2, y).scrollIntoView(), !L || !i)
      return !0;
    const I = L.filter((V) => C.includes(V.type.name));
    t.ensureMarks(I);
  }
  return !0;
}, go = (n, e) => {
  const t = Ul((o) => o.type === e)(n.selection);
  if (!t)
    return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0)
    return !0;
  const i = n.doc.nodeAt(r);
  return t.node.type === (i == null ? void 0 : i.type) && en(n.doc, t.pos) && n.join(t.pos), !0;
}, yo = (n, e) => {
  const t = Ul((o) => o.type === e)(n.selection);
  if (!t)
    return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0)
    return !0;
  const i = n.doc.nodeAt(r);
  return t.node.type === (i == null ? void 0 : i.type) && en(n.doc, r) && n.join(r), !0;
}, kb = (n, e, t, r = {}) => ({ editor: i, tr: s, state: o, dispatch: l, chain: a, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = Ae(n, o.schema), m = Ae(e, o.schema), { selection: g, storedMarks: y } = o, { $from: b, $to: E } = g, C = b.blockRange(E), L = y || g.$to.parentOffset && g.$from.marks();
  if (!C)
    return !1;
  const I = Ul((V) => $c(V.type.name, d))(g);
  if (C.depth >= 1 && I && C.depth - I.depth <= 1) {
    if (I.node.type === h)
      return c.liftListItem(m);
    if ($c(I.node.type.name, d) && h.validContent(I.node.content) && l)
      return a().command(() => (s.setNodeMarkup(I.pos, h), !0)).command(() => go(s, h)).command(() => yo(s, h)).run();
  }
  return !t || !L || !l ? a().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => go(s, h)).command(() => yo(s, h)).run() : a().command(() => {
    const V = u().wrapInList(h, r), K = L.filter((v) => f.includes(v.type.name));
    return s.ensureMarks(K), V ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => go(s, h)).command(() => yo(s, h)).run();
}, Sb = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = tn(n, r.schema);
  return rl(r, o, e) ? i.unsetMark(o, { extendEmptyMarkRange: s }) : i.setMark(o, e);
}, wb = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const s = Ae(n, r.schema), o = Ae(e, r.schema), l = Fr(r, s, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(o, a) : i.setNode(s, { ...a, ...t });
}, xb = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Ae(n, t.schema);
  return Fr(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Cb = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let s;
    if (i.spec.isInputRules && (s = i.getState(n))) {
      if (e) {
        const o = n.tr, l = s.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1)
          o.step(l.steps[a].invert(l.docs[a]));
        if (s.text) {
          const a = o.doc.resolve(s.from).marks();
          o.replaceWith(s.from, s.to, n.schema.text(s.text, a));
        } else
          o.delete(s.from, s.to);
      }
      return !0;
    }
  }
  return !1;
}, Tb = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, { empty: r, ranges: i } = t;
  return r || e && i.forEach((s) => {
    n.removeMark(s.$from.pos, s.$to.pos);
  }), !0;
}, Eb = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  var s;
  const { extendEmptyMarkRange: o = !1 } = e, { selection: l } = t, a = tn(n, r.schema), { $from: c, empty: u, ranges: d } = l;
  if (!i)
    return !0;
  if (u && o) {
    let { from: f, to: h } = l;
    const m = (s = c.marks().find((y) => y.type === a)) === null || s === void 0 ? void 0 : s.attrs, g = Wl(c, a, m);
    g && (f = g.from, h = g.to), t.removeMark(f, h, a);
  } else
    d.forEach((f) => {
      t.removeMark(f.$from.pos, f.$to.pos, a);
    });
  return t.removeStoredMark(a), !0;
}, Ab = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const l = Rs(typeof n == "string" ? n : n.name, r.schema);
  return l ? (l === "node" && (s = Ae(n, r.schema)), l === "mark" && (o = tn(n, r.schema)), i && t.selection.ranges.forEach((a) => {
    const c = a.$from.pos, u = a.$to.pos;
    let d, f, h, m;
    t.selection.empty ? r.doc.nodesBetween(c, u, (g, y) => {
      s && s === g.type && (h = Math.max(y, c), m = Math.min(y + g.nodeSize, u), d = y, f = g);
    }) : r.doc.nodesBetween(c, u, (g, y) => {
      y < c && s && s === g.type && (h = Math.max(y, c), m = Math.min(y + g.nodeSize, u), d = y, f = g), y >= c && y <= u && (s && s === g.type && t.setNodeMarkup(y, void 0, {
        ...g.attrs,
        ...e
      }), o && g.marks.length && g.marks.forEach((b) => {
        if (o === b.type) {
          const E = Math.max(y, c), C = Math.min(y + g.nodeSize, u);
          t.addMark(E, C, o.create({
            ...b.attrs,
            ...e
          }));
        }
      }));
    }), f && (d !== void 0 && t.setNodeMarkup(d, void 0, {
      ...f.attrs,
      ...e
    }), o && f.marks.length && f.marks.forEach((g) => {
      o === g.type && t.addMark(h, m, o.create({
        ...g.attrs,
        ...e
      }));
    }));
  }), !0) : !1;
}, Mb = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Ae(n, t.schema);
  return $g(i, e)(t, r);
}, vb = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Ae(n, t.schema);
  return Vg(i, e)(t, r);
};
var Ob = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  blur: uy,
  clearContent: dy,
  clearNodes: fy,
  command: hy,
  createParagraphNear: py,
  cut: my,
  deleteCurrentNode: gy,
  deleteNode: yy,
  deleteRange: by,
  deleteSelection: ky,
  enter: Sy,
  exitCode: wy,
  extendMarkRange: xy,
  first: Cy,
  focus: Ey,
  forEach: Ay,
  insertContent: My,
  insertContentAt: Ny,
  joinBackward: Dy,
  joinDown: Ly,
  joinForward: Iy,
  joinItemBackward: Py,
  joinItemForward: By,
  joinTextblockBackward: _y,
  joinTextblockForward: zy,
  joinUp: Ry,
  keyboardShortcut: Hy,
  lift: $y,
  liftEmptyBlock: Vy,
  liftListItem: Wy,
  newlineInCode: Uy,
  resetAttributes: jy,
  scrollIntoView: Ky,
  selectAll: qy,
  selectNodeBackward: Gy,
  selectNodeForward: Jy,
  selectParentNode: Yy,
  selectTextblockEnd: Xy,
  selectTextblockStart: Qy,
  setContent: Zy,
  setMark: db,
  setMeta: fb,
  setNode: hb,
  setNodeSelection: pb,
  setTextSelection: mb,
  sinkListItem: gb,
  splitBlock: yb,
  splitListItem: bb,
  toggleList: kb,
  toggleMark: Sb,
  toggleNode: wb,
  toggleWrap: xb,
  undoInputRule: Cb,
  unsetAllMarks: Tb,
  unsetMark: Eb,
  updateAttributes: Ab,
  wrapIn: Mb,
  wrapInList: vb
});
const Nb = pe.create({
  name: "commands",
  addCommands() {
    return {
      ...Ob
    };
  }
}), Rb = pe.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("tiptapDrop"),
        props: {
          handleDrop: (n, e, t, r) => {
            this.editor.emit("drop", {
              editor: this.editor,
              event: e,
              slice: t,
              moved: r
            });
          }
        }
      })
    ];
  }
}), Lb = pe.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("editable"),
        props: {
          editable: () => this.editor.options.editable
        }
      })
    ];
  }
}), Db = new Me("focusEvents"), Ib = pe.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [
      new me({
        key: Db,
        props: {
          handleDOMEvents: {
            focus: (e, t) => {
              n.isFocused = !0;
              const r = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
              return e.dispatch(r), !1;
            },
            blur: (e, t) => {
              n.isFocused = !1;
              const r = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
              return e.dispatch(r), !1;
            }
          }
        }
      })
    ];
  }
}), Pb = pe.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: o }) => [
      () => o.undoInputRule(),
      // maybe convert first text block node to default node
      () => o.command(({ tr: l }) => {
        const { selection: a, doc: c } = l, { empty: u, $anchor: d } = a, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, y = d.pos - d.parentOffset, b = g && m.parent.childCount === 1 ? y === d.pos : H.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : o.clearNodes();
      }),
      () => o.deleteSelection(),
      () => o.joinBackward(),
      () => o.selectNodeBackward()
    ]), e = () => this.editor.commands.first(({ commands: o }) => [
      () => o.deleteSelection(),
      () => o.deleteCurrentNode(),
      () => o.joinForward(),
      () => o.selectNodeForward()
    ]), r = {
      Enter: () => this.editor.commands.first(({ commands: o }) => [
        () => o.newlineInCode(),
        () => o.createParagraphNear(),
        () => o.liftEmptyBlock(),
        () => o.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: n,
      "Mod-Backspace": n,
      "Shift-Backspace": n,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, i = {
      ...r
    }, s = {
      ...r,
      "Ctrl-h": n,
      "Alt-Backspace": n,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return Vi() || xf() ? s : i;
  },
  addProseMirrorPlugins() {
    return [
      // With this plugin we check if the whole document was selected and deleted.
      // In this case we will additionally call `clearNodes()` to convert e.g. a heading
      // to a paragraph if necessary.
      // This is an alternative to ProseMirror's `AllSelection`, which doesn’t work well
      // with many other commands.
      new me({
        key: new Me("clearDocument"),
        appendTransaction: (n, e, t) => {
          if (n.some((g) => g.getMeta("composition")))
            return;
          const r = n.some((g) => g.docChanged) && !e.doc.eq(t.doc), i = n.some((g) => g.getMeta("preventClearDocument"));
          if (!r || i)
            return;
          const { empty: s, from: o, to: l } = e.selection, a = H.atStart(e.doc).from, c = H.atEnd(e.doc).to;
          if (s || !(o === a && l === c) || !Ls(t.doc))
            return;
          const f = t.tr, h = As({
            state: t,
            transaction: f
          }), { commands: m } = new Ms({
            editor: this.editor,
            state: h
          });
          if (m.clearNodes(), !!f.steps.length)
            return f;
        }
      })
    ];
  }
}), Bb = pe.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("tiptapPaste"),
        props: {
          handlePaste: (n, e, t) => {
            this.editor.emit("paste", {
              editor: this.editor,
              event: e,
              slice: t
            });
          }
        }
      })
    ];
  }
}), _b = pe.create({
  name: "tabindex",
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("tabindex"),
        props: {
          attributes: () => this.editor.isEditable ? { tabindex: "0" } : {}
        }
      })
    ];
  }
});
class un {
  get name() {
    return this.node.type.name;
  }
  constructor(e, t, r = !1, i = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = r, this.resolvedPos = e, this.editor = t, this.currentNode = i;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var e;
    return (e = this.actualDepth) !== null && e !== void 0 ? e : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(e) {
    let t = this.from, r = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      t = this.from + 1, r = this.to - 1;
    }
    this.editor.commands.insertContentAt({ from: t, to: r }, e);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return {
      from: this.from,
      to: this.to
    };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0)
      return null;
    const e = this.resolvedPos.start(this.resolvedPos.depth - 1), t = this.resolvedPos.doc.resolve(e);
    return new un(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new un(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new un(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, r) => {
      const i = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = this.pos + r + (s ? 0 : 1);
      if (o < 0 || o > this.resolvedPos.doc.nodeSize - 2)
        return;
      const l = this.resolvedPos.doc.resolve(o);
      if (!i && l.depth <= this.depth)
        return;
      const a = new un(l, this.editor, i, i ? t : null);
      i && (a.actualDepth = this.depth + 1), e.push(new un(l, this.editor, i, i ? t : null));
    }), e;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    const e = this.children;
    return e[e.length - 1] || null;
  }
  closest(e, t = {}) {
    let r = null, i = this.parent;
    for (; i && !r; ) {
      if (i.node.type.name === e)
        if (Object.keys(t).length > 0) {
          const s = i.node.attrs, o = Object.keys(t);
          for (let l = 0; l < o.length; l += 1) {
            const a = o[l];
            if (s[a] !== t[a])
              break;
          }
        } else
          r = i;
      i = i.parent;
    }
    return r;
  }
  querySelector(e, t = {}) {
    return this.querySelectorAll(e, t, !0)[0] || null;
  }
  querySelectorAll(e, t = {}, r = !1) {
    let i = [];
    if (!this.children || this.children.length === 0)
      return i;
    const s = Object.keys(t);
    return this.children.forEach((o) => {
      r && i.length > 0 || (o.node.type.name === e && s.every((a) => t[a] === o.node.attrs[a]) && i.push(o), !(r && i.length > 0) && (i = i.concat(o.querySelectorAll(e, t, r))));
    }), i;
  }
  setAttribute(e) {
    const { tr: t } = this.editor.state;
    t.setNodeMarkup(this.from, void 0, {
      ...this.node.attrs,
      ...e
    }), this.editor.view.dispatch(t);
  }
}
const zb = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}

.tippy-box[data-animation=fade][data-state=hidden] {
  opacity: 0
}`;
function Fb(n, e, t) {
  const r = document.querySelector("style[data-tiptap-style]");
  if (r !== null)
    return r;
  const i = document.createElement("style");
  return e && i.setAttribute("nonce", e), i.setAttribute("data-tiptap-style", ""), i.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(i), i;
}
class Hb extends Jg {
  constructor(e = {}) {
    super(), this.isFocused = !1, this.isInitialized = !1, this.extensionStorage = {}, this.options = {
      element: document.createElement("div"),
      content: "",
      injectCSS: !0,
      injectNonce: void 0,
      extensions: [],
      autofocus: !1,
      editable: !0,
      editorProps: {},
      parseOptions: {},
      coreExtensionOptions: {},
      enableInputRules: !0,
      enablePasteRules: !0,
      enableCoreExtensions: !0,
      enableContentCheck: !1,
      emitContentError: !1,
      onBeforeCreate: () => null,
      onCreate: () => null,
      onUpdate: () => null,
      onSelectionUpdate: () => null,
      onTransaction: () => null,
      onFocus: () => null,
      onBlur: () => null,
      onDestroy: () => null,
      onContentError: ({ error: t }) => {
        throw t;
      },
      onPaste: () => null,
      onDrop: () => null
    }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("contentError", this.options.onContentError), this.createView(), this.injectCSS(), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: t, slice: r, moved: i }) => this.options.onDrop(t, r, i)), this.on("paste", ({ event: t, slice: r }) => this.options.onPaste(t, r)), window.setTimeout(() => {
      this.isDestroyed || (this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  /**
   * Returns the editor storage.
   */
  get storage() {
    return this.extensionStorage;
  }
  /**
   * An object of all registered commands.
   */
  get commands() {
    return this.commandManager.commands;
  }
  /**
   * Create a command chain to call multiple commands at once.
   */
  chain() {
    return this.commandManager.chain();
  }
  /**
   * Check if a command or a command chain can be executed. Without executing it.
   */
  can() {
    return this.commandManager.can();
  }
  /**
   * Inject CSS styles.
   */
  injectCSS() {
    this.options.injectCSS && document && (this.css = Fb(zb, this.options.injectNonce));
  }
  /**
   * Update editor options.
   *
   * @param options A list of options
   */
  setOptions(e = {}) {
    this.options = {
      ...this.options,
      ...e
    }, !(!this.view || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
  }
  /**
   * Update editable state of the editor.
   */
  setEditable(e, t = !0) {
    this.setOptions({ editable: e }), t && this.emit("update", { editor: this, transaction: this.state.tr });
  }
  /**
   * Returns whether the editor is editable.
   */
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  /**
   * Returns the editor state.
   */
  get state() {
    return this.view.state;
  }
  /**
   * Register a ProseMirror plugin.
   *
   * @param plugin A ProseMirror plugin
   * @param handlePlugins Control how to merge the plugin into the existing plugins.
   * @returns The new editor state
   */
  registerPlugin(e, t) {
    const r = pf(t) ? t(e, [...this.state.plugins]) : [...this.state.plugins, e], i = this.state.reconfigure({ plugins: r });
    return this.view.updateState(i), i;
  }
  /**
   * Unregister a ProseMirror plugin.
   *
   * @param nameOrPluginKeyToRemove The plugins name
   * @returns The new editor state or undefined if the editor is destroyed
   */
  unregisterPlugin(e) {
    if (this.isDestroyed)
      return;
    const t = this.state.plugins;
    let r = t;
    if ([].concat(e).forEach((s) => {
      const o = typeof s == "string" ? `${s}$` : s.key;
      r = r.filter((l) => !l.key.startsWith(o));
    }), t.length === r.length)
      return;
    const i = this.state.reconfigure({
      plugins: r
    });
    return this.view.updateState(i), i;
  }
  /**
   * Creates an extension manager.
   */
  createExtensionManager() {
    var e, t;
    const i = [...this.options.enableCoreExtensions ? [
      Lb,
      cy.configure({
        blockSeparator: (t = (e = this.options.coreExtensionOptions) === null || e === void 0 ? void 0 : e.clipboardTextSerializer) === null || t === void 0 ? void 0 : t.blockSeparator
      }),
      Nb,
      Ib,
      Pb,
      _b,
      Rb,
      Bb
    ].filter((s) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[s.name] !== !1 : !0) : [], ...this.options.extensions].filter((s) => ["extension", "node", "mark"].includes(s == null ? void 0 : s.type));
    this.extensionManager = new Hn(i, this);
  }
  /**
   * Creates an command manager.
   */
  createCommandManager() {
    this.commandManager = new Ms({
      editor: this
    });
  }
  /**
   * Creates a ProseMirror schema.
   */
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  /**
   * Creates a ProseMirror view.
   */
  createView() {
    var e;
    let t;
    try {
      t = nl(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (o) {
      if (!(o instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(o.message))
        throw o;
      this.emit("contentError", {
        editor: this,
        error: o,
        disableCollaboration: () => {
          this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((l) => l.name !== "collaboration"), this.createExtensionManager();
        }
      }), t = nl(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
    }
    const r = Sf(t, this.options.autofocus);
    this.view = new Zd(this.options.element, {
      ...this.options.editorProps,
      attributes: {
        // add `role="textbox"` to the editor element
        role: "textbox",
        ...(e = this.options.editorProps) === null || e === void 0 ? void 0 : e.attributes
      },
      dispatchTransaction: this.dispatchTransaction.bind(this),
      state: Fn.create({
        doc: t,
        selection: r || void 0
      })
    });
    const i = this.state.reconfigure({
      plugins: this.extensionManager.plugins
    });
    this.view.updateState(i), this.createNodeViews(), this.prependClass();
    const s = this.view.dom;
    s.editor = this;
  }
  /**
   * Creates all node views.
   */
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({
      nodeViews: this.extensionManager.nodeViews
    });
  }
  /**
   * Prepend class name to element.
   */
  prependClass() {
    this.view.dom.className = `tiptap ${this.view.dom.className}`;
  }
  captureTransaction(e) {
    this.isCapturingTransaction = !0, e(), this.isCapturingTransaction = !1;
    const t = this.capturedTransaction;
    return this.capturedTransaction = null, t;
  }
  /**
   * The callback over which to send transactions (state updates) produced by the view.
   *
   * @param transaction An editor state transaction
   */
  dispatchTransaction(e) {
    if (this.view.isDestroyed)
      return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = e;
        return;
      }
      e.steps.forEach((o) => {
        var l;
        return (l = this.capturedTransaction) === null || l === void 0 ? void 0 : l.step(o);
      });
      return;
    }
    const t = this.state.apply(e), r = !this.state.selection.eq(t.selection);
    this.emit("beforeTransaction", {
      editor: this,
      transaction: e,
      nextState: t
    }), this.view.updateState(t), this.emit("transaction", {
      editor: this,
      transaction: e
    }), r && this.emit("selectionUpdate", {
      editor: this,
      transaction: e
    });
    const i = e.getMeta("focus"), s = e.getMeta("blur");
    i && this.emit("focus", {
      editor: this,
      event: i.event,
      transaction: e
    }), s && this.emit("blur", {
      editor: this,
      event: s.event,
      transaction: e
    }), !(!e.docChanged || e.getMeta("preventUpdate")) && this.emit("update", {
      editor: this,
      transaction: e
    });
  }
  /**
   * Get attributes of the currently selected node or mark.
   */
  getAttributes(e) {
    return Ef(this.state, e);
  }
  isActive(e, t) {
    const r = typeof e == "string" ? e : null, i = typeof e == "string" ? t : e;
    return ab(this.state, r, i);
  }
  /**
   * Get the document as JSON.
   */
  getJSON() {
    return this.state.doc.toJSON();
  }
  /**
   * Get the document as HTML.
   */
  getHTML() {
    return $l(this.state.doc.content, this.schema);
  }
  /**
   * Get the document as text.
   */
  getText(e) {
    const { blockSeparator: t = `

`, textSerializers: r = {} } = e || {};
    return rb(this.state.doc, {
      blockSeparator: t,
      textSerializers: {
        ...yf(this.schema),
        ...r
      }
    });
  }
  /**
   * Check if there is no content.
   */
  get isEmpty() {
    return Ls(this.state.doc);
  }
  /**
   * Get the number of characters for the current document.
   *
   * @deprecated
   */
  getCharacterCount() {
    return console.warn('[tiptap warn]: "editor.getCharacterCount()" is deprecated. Please use "editor.storage.characterCount.characters()" instead.'), this.state.doc.content.size - 2;
  }
  /**
   * Destroy the editor.
   */
  destroy() {
    if (this.emit("destroy"), this.view) {
      const e = this.view.dom;
      e && e.editor && delete e.editor, this.view.destroy();
    }
    this.removeAllListeners();
  }
  /**
   * Check if the editor is already destroyed.
   */
  get isDestroyed() {
    var e;
    return !(!((e = this.view) === null || e === void 0) && e.docView);
  }
  $node(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelector(e, t)) || null;
  }
  $nodes(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelectorAll(e, t)) || null;
  }
  $pos(e) {
    const t = this.state.doc.resolve(e);
    return new un(t, this);
  }
  get $doc() {
    return this.$pos(0);
  }
}
function xn(n) {
  return new Os({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = $(n.getAttributes, void 0, r);
      if (i === !1 || i === null)
        return null;
      const { tr: s } = e, o = r[r.length - 1], l = r[0];
      if (o) {
        const a = l.search(/\S/), c = t.from + l.indexOf(o), u = c + o.length;
        if (jl(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((g) => g === n.type && g !== h.mark.type)).filter((h) => h.to > c).length)
          return null;
        u < t.to && s.delete(u, t.to), c > t.from && s.delete(t.from + a, c);
        const f = t.from + a + o.length;
        s.addMark(t.from + a, f, n.type.create(i || {})), s.removeStoredMark(n.type);
      }
    }
  });
}
function Af(n) {
  return new Os({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = $(n.getAttributes, void 0, r) || {}, { tr: s } = e, o = t.from;
      let l = t.to;
      const a = n.type.create(i);
      if (r[1]) {
        const c = r[0].lastIndexOf(r[1]);
        let u = o + c;
        u > l ? u = l : l = u + r[1].length;
        const d = r[0][r[0].length - 1];
        s.insertText(d, o + r[0].length - 1), s.replaceWith(u, l, a);
      } else if (r[0]) {
        const c = n.type.isInline ? o : o - 1;
        s.insert(c, n.type.create(i)).delete(s.mapping.map(o), s.mapping.map(l));
      }
      s.scrollIntoView();
    }
  });
}
function il(n) {
  return new Os({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = e.doc.resolve(t.from), s = $(n.getAttributes, void 0, r) || {};
      if (!i.node(-1).canReplaceWith(i.index(-1), i.indexAfter(-1), n.type))
        return null;
      e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
    }
  });
}
function Hr(n) {
  return new Os({
    find: n.find,
    handler: ({ state: e, range: t, match: r, chain: i }) => {
      const s = $(n.getAttributes, void 0, r) || {}, o = e.tr.delete(t.from, t.to), a = o.doc.resolve(t.from).blockRange(), c = a && xl(a, n.type, s);
      if (!c)
        return null;
      if (o.wrap(a, c), n.keepMarks && n.editor) {
        const { selection: d, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, m = f || d.$to.parentOffset && d.$from.marks();
        if (m) {
          const g = m.filter((y) => h.includes(y.type.name));
          o.ensureMarks(g);
        }
      }
      if (n.keepAttributes) {
        const d = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
        i().updateAttributes(d, s).run();
      }
      const u = o.doc.resolve(t.from - 1).nodeBefore;
      u && u.type === n.type && en(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(r, u)) && o.join(t.from - 1);
    }
  });
}
class Se {
  constructor(e = {}) {
    this.type = "node", this.name = "node", this.parent = null, this.child = null, this.config = {
      name: this.name,
      defaultOptions: {}
    }, this.config = {
      ...this.config,
      ...e
    }, this.name = this.config.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = $(R(this, "addOptions", {
      name: this.name
    }))), this.storage = $(R(this, "addStorage", {
      name: this.name,
      options: this.options
    })) || {};
  }
  static create(e = {}) {
    return new Se(e);
  }
  configure(e = {}) {
    const t = this.extend({
      ...this.config,
      addOptions: () => Ns(this.options, e)
    });
    return t.name = this.name, t.parent = this.parent, t;
  }
  extend(e = {}) {
    const t = new Se(e);
    return t.parent = this, this.child = t, t.name = e.name ? e.name : t.parent.name, e.defaultOptions && Object.keys(e.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t.name}".`), t.options = $(R(t, "addOptions", {
      name: t.name
    })), t.storage = $(R(t, "addStorage", {
      name: t.name,
      options: t.options
    })), t;
  }
}
function Zt(n) {
  return new mf({
    find: n.find,
    handler: ({ state: e, range: t, match: r, pasteEvent: i }) => {
      const s = $(n.getAttributes, void 0, r, i);
      if (s === !1 || s === null)
        return null;
      const { tr: o } = e, l = r[r.length - 1], a = r[0];
      let c = t.to;
      if (l) {
        const u = a.search(/\S/), d = t.from + a.indexOf(l), f = d + l.length;
        if (jl(t.from, t.to, e.doc).filter((m) => m.mark.type.excluded.find((y) => y === n.type && y !== m.mark.type)).filter((m) => m.to > d).length)
          return null;
        f < t.to && o.delete(f, t.to), d > t.from && o.delete(t.from + u, d), c = t.from + u + l.length, o.addMark(t.from + u, c, n.type.create(s || {})), o.removeStoredMark(n.type);
      }
    }
  });
}
function $b(n, e) {
  const { selection: t } = n, { $from: r } = t;
  if (t instanceof D) {
    const s = r.index();
    return r.parent.canReplaceWith(s, s + 1, e);
  }
  let i = r.depth;
  for (; i >= 0; ) {
    const s = r.index(i);
    if (r.node(i).contentMatchAt(s).matchType(e))
      return !0;
    i -= 1;
  }
  return !1;
}
function Vb(n) {
  return new mf({
    find: n.find,
    handler({ match: e, chain: t, range: r, pasteEvent: i }) {
      const s = $(n.getAttributes, void 0, e, i), o = $(n.getContent, void 0, s);
      if (s === !1 || s === null)
        return null;
      const l = { type: n.type.name, attrs: s };
      o && (l.content = o), e.input && t().deleteRange(r).insertContentAt(r.from, l);
    }
  });
}
const Wb = /^\s*>\s$/, Ub = Se.create({
  name: "blockquote",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  content: "block+",
  group: "block",
  defining: !0,
  parseHTML() {
    return [
      { tag: "blockquote" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["blockquote", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setBlockquote: () => ({ commands: n }) => n.wrapIn(this.name),
      toggleBlockquote: () => ({ commands: n }) => n.toggleWrap(this.name),
      unsetBlockquote: () => ({ commands: n }) => n.lift(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-b": () => this.editor.commands.toggleBlockquote()
    };
  },
  addInputRules() {
    return [
      Hr({
        find: Wb,
        type: this.type
      })
    ];
  }
}), jb = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, Kb = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, qb = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, Gb = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, Jb = Ke.create({
  name: "bold",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "strong"
      },
      {
        tag: "b",
        getAttrs: (n) => n.style.fontWeight !== "normal" && null
      },
      {
        style: "font-weight=400",
        clearMark: (n) => n.type.name === this.name
      },
      {
        style: "font-weight",
        getAttrs: (n) => /^(bold(er)?|[5-9]\d{2,})$/.test(n) && null
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["strong", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setBold: () => ({ commands: n }) => n.setMark(this.name),
      toggleBold: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetBold: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-b": () => this.editor.commands.toggleBold(),
      "Mod-B": () => this.editor.commands.toggleBold()
    };
  },
  addInputRules() {
    return [
      xn({
        find: jb,
        type: this.type
      }),
      xn({
        find: qb,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Zt({
        find: Kb,
        type: this.type
      }),
      Zt({
        find: Gb,
        type: this.type
      })
    ];
  }
}), Yb = "listItem", Wc = "textStyle", Uc = /^\s*([-+*])\s$/, Xb = Se.create({
  name: "bulletList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [
      { tag: "ul" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["ul", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      toggleBulletList: () => ({ commands: n, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Yb, this.editor.getAttributes(Wc)).run() : n.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-8": () => this.editor.commands.toggleBulletList()
    };
  },
  addInputRules() {
    let n = Hr({
      find: Uc,
      type: this.type
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (n = Hr({
      find: Uc,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: () => this.editor.getAttributes(Wc),
      editor: this.editor
    })), [
      n
    ];
  }
}), Qb = /(^|[^`])`([^`]+)`(?!`)/, Zb = /(^|[^`])`([^`]+)`(?!`)/g, e0 = Ke.create({
  name: "code",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  excludes: "_",
  code: !0,
  exitable: !0,
  parseHTML() {
    return [
      { tag: "code" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["code", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setCode: () => ({ commands: n }) => n.setMark(this.name),
      toggleCode: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetCode: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-e": () => this.editor.commands.toggleCode()
    };
  },
  addInputRules() {
    return [
      xn({
        find: Qb,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Zt({
        find: Zb,
        type: this.type
      })
    ];
  }
}), t0 = /^```([a-z]+)?[\s\n]$/, n0 = /^~~~([a-z]+)?[\s\n]$/, r0 = Se.create({
  name: "codeBlock",
  addOptions() {
    return {
      languageClassPrefix: "language-",
      exitOnTripleEnter: !0,
      exitOnArrowDown: !0,
      defaultLanguage: null,
      HTMLAttributes: {}
    };
  },
  content: "text*",
  marks: "",
  group: "block",
  code: !0,
  defining: !0,
  addAttributes() {
    return {
      language: {
        default: this.options.defaultLanguage,
        parseHTML: (n) => {
          var e;
          const { languageClassPrefix: t } = this.options, s = [...((e = n.firstElementChild) === null || e === void 0 ? void 0 : e.classList) || []].filter((o) => o.startsWith(t)).map((o) => o.replace(t, ""))[0];
          return s || null;
        },
        rendered: !1
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "pre",
        preserveWhitespace: "full"
      }
    ];
  },
  renderHTML({ node: n, HTMLAttributes: e }) {
    return [
      "pre",
      J(this.options.HTMLAttributes, e),
      [
        "code",
        {
          class: n.attrs.language ? this.options.languageClassPrefix + n.attrs.language : null
        },
        0
      ]
    ];
  },
  addCommands() {
    return {
      setCodeBlock: (n) => ({ commands: e }) => e.setNode(this.name, n),
      toggleCodeBlock: (n) => ({ commands: e }) => e.toggleNode(this.name, "paragraph", n)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
      // remove code block when at start of document or code block is empty
      Backspace: () => {
        const { empty: n, $anchor: e } = this.editor.state.selection, t = e.pos === 1;
        return !n || e.parent.type.name !== this.name ? !1 : t || !e.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
      },
      // exit node on triple enter
      Enter: ({ editor: n }) => {
        if (!this.options.exitOnTripleEnter)
          return !1;
        const { state: e } = n, { selection: t } = e, { $from: r, empty: i } = t;
        if (!i || r.parent.type !== this.type)
          return !1;
        const s = r.parentOffset === r.parent.nodeSize - 2, o = r.parent.textContent.endsWith(`

`);
        return !s || !o ? !1 : n.chain().command(({ tr: l }) => (l.delete(r.pos - 2, r.pos), !0)).exitCode().run();
      },
      // exit node on arrow down
      ArrowDown: ({ editor: n }) => {
        if (!this.options.exitOnArrowDown)
          return !1;
        const { state: e } = n, { selection: t, doc: r } = e, { $from: i, empty: s } = t;
        if (!s || i.parent.type !== this.type || !(i.parentOffset === i.parent.nodeSize - 2))
          return !1;
        const l = i.after();
        return l === void 0 ? !1 : r.nodeAt(l) ? n.commands.command(({ tr: c }) => (c.setSelection(H.near(r.resolve(l))), !0)) : n.commands.exitCode();
      }
    };
  },
  addInputRules() {
    return [
      il({
        find: t0,
        type: this.type,
        getAttributes: (n) => ({
          language: n[1]
        })
      }),
      il({
        find: n0,
        type: this.type,
        getAttributes: (n) => ({
          language: n[1]
        })
      })
    ];
  },
  addProseMirrorPlugins() {
    return [
      // this plugin creates a code block for pasted content from VS Code
      // we can also detect the copied code language
      new me({
        key: new Me("codeBlockVSCodeHandler"),
        props: {
          handlePaste: (n, e) => {
            if (!e.clipboardData || this.editor.isActive(this.type.name))
              return !1;
            const t = e.clipboardData.getData("text/plain"), r = e.clipboardData.getData("vscode-editor-data"), i = r ? JSON.parse(r) : void 0, s = i == null ? void 0 : i.mode;
            if (!t || !s)
              return !1;
            const { tr: o, schema: l } = n.state, a = l.text(t.replace(/\r\n?/g, `
`));
            return o.replaceSelectionWith(this.type.create({ language: s }, a)), o.selection.$from.parent.type !== this.type && o.setSelection(P.near(o.doc.resolve(Math.max(0, o.selection.from - 2)))), o.setMeta("paste", !0), n.dispatch(o), !0;
          }
        }
      })
    ];
  }
}), i0 = Se.create({
  name: "doc",
  topNode: !0,
  content: "block+"
});
function s0(n = {}) {
  return new me({
    view(e) {
      return new o0(e, n);
    }
  });
}
class o0 {
  constructor(e, t) {
    var r;
    this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (r = t.width) !== null && r !== void 0 ? r : 1, this.color = t.color === !1 ? void 0 : t.color || "black", this.class = t.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((i) => {
      let s = (o) => {
        this[i](o);
      };
      return e.dom.addEventListener(i, s), { name: i, handler: s };
    });
  }
  destroy() {
    this.setCursor(null), this.handlers.forEach(({ name: e, handler: t }) => this.editorView.dom.removeEventListener(e, t));
  }
  update(e, t) {
    if (this.cursorPos != null && t.doc != e.state.doc)
      if (this.lastDragEvent) {
        let r = this.computeTarget(this.lastDragEvent);
        r == this.cursorPos ? this.updateOverlay() : this.setCursor(r);
      } else
        this.updateOverlay();
  }
  setCursor(e) {
    e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
  }
  updateOverlay() {
    let e = this.editorView.state.doc.resolve(this.cursorPos), t = !e.parent.inlineContent, r, i = this.editorView.dom, s = i.getBoundingClientRect(), o = s.width / i.offsetWidth, l = s.height / i.offsetHeight;
    if (t) {
      let d = e.nodeBefore, f = e.nodeAfter;
      if (d || f) {
        let h = this.editorView.nodeDOM(this.cursorPos - (d ? d.nodeSize : 0));
        if (h) {
          let m = h.getBoundingClientRect(), g = d ? m.bottom : m.top;
          d && f && (g = (g + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
          let y = this.width / 2 * l;
          r = { left: m.left, right: m.right, top: g - y, bottom: g + y };
        }
      }
    }
    if (!r) {
      let d = this.editorView.coordsAtPos(this.cursorPos), f = this.width / 2 * o;
      r = { left: d.left - f, right: d.left + f, top: d.top, bottom: d.bottom };
    }
    let a = this.editorView.dom.offsetParent;
    this.element || (this.element = a.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", t), this.element.classList.toggle("prosemirror-dropcursor-inline", !t);
    let c, u;
    if (!a || a == document.body && getComputedStyle(a).position == "static")
      c = -pageXOffset, u = -pageYOffset;
    else {
      let d = a.getBoundingClientRect(), f = d.width / a.offsetWidth, h = d.height / a.offsetHeight;
      c = d.left - a.scrollLeft * f, u = d.top - a.scrollTop * h;
    }
    this.element.style.left = (r.left - c) / o + "px", this.element.style.top = (r.top - u) / l + "px", this.element.style.width = (r.right - r.left) / o + "px", this.element.style.height = (r.bottom - r.top) / l + "px";
  }
  scheduleRemoval(e) {
    clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e);
  }
  computeTarget(e) {
    let t = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }), r = t && t.inside >= 0 && this.editorView.state.doc.nodeAt(t.inside), i = r && r.type.spec.disableDropCursor, s = typeof i == "function" ? i(this.editorView, t, e) : i;
    if (!t || s)
      return null;
    let o = t.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let l = ld(this.editorView.state.doc, o, this.editorView.dragging.slice);
      l != null && (o = l);
    }
    return o;
  }
  dragover(e) {
    if (!this.editorView.editable)
      return;
    this.lastDragEvent = e;
    let t = this.computeTarget(e);
    t != null && (this.setCursor(t), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(e) {
    this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
  }
}
const l0 = pe.create({
  name: "dropCursor",
  addOptions() {
    return {
      color: "currentColor",
      width: 1,
      class: void 0
    };
  },
  addProseMirrorPlugins() {
    return [
      s0(this.options)
    ];
  }
});
class ae extends H {
  /**
  Create a gap cursor.
  */
  constructor(e) {
    super(e, e);
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    return ae.valid(r) ? new ae(r) : H.near(r);
  }
  content() {
    return O.empty;
  }
  eq(e) {
    return e instanceof ae && e.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new ae(e.resolve(t.pos));
  }
  /**
  @internal
  */
  getBookmark() {
    return new Kl(this.anchor);
  }
  /**
  @internal
  */
  static valid(e) {
    let t = e.parent;
    if (t.inlineContent || !a0(e) || !c0(e))
      return !1;
    let r = t.type.spec.allowGapCursor;
    if (r != null)
      return r;
    let i = t.contentMatchAt(e.index()).defaultType;
    return i && i.isTextblock;
  }
  /**
  @internal
  */
  static findGapCursorFrom(e, t, r = !1) {
    e: for (; ; ) {
      if (!r && ae.valid(e))
        return e;
      let i = e.pos, s = null;
      for (let o = e.depth; ; o--) {
        let l = e.node(o);
        if (t > 0 ? e.indexAfter(o) < l.childCount : e.index(o) > 0) {
          s = l.child(t > 0 ? e.indexAfter(o) : e.index(o) - 1);
          break;
        } else if (o == 0)
          return null;
        i += t;
        let a = e.doc.resolve(i);
        if (ae.valid(a))
          return a;
      }
      for (; ; ) {
        let o = t > 0 ? s.firstChild : s.lastChild;
        if (!o) {
          if (s.isAtom && !s.isText && !D.isSelectable(s)) {
            e = e.doc.resolve(i + s.nodeSize * t), r = !1;
            continue e;
          }
          break;
        }
        s = o, i += t;
        let l = e.doc.resolve(i);
        if (ae.valid(l))
          return l;
      }
      return null;
    }
  }
}
ae.prototype.visible = !1;
ae.findFrom = ae.findGapCursorFrom;
H.jsonID("gapcursor", ae);
class Kl {
  constructor(e) {
    this.pos = e;
  }
  map(e) {
    return new Kl(e.map(this.pos));
  }
  resolve(e) {
    let t = e.resolve(this.pos);
    return ae.valid(t) ? new ae(t) : H.near(t);
  }
}
function Mf(n) {
  return n.isAtom || n.spec.isolating || n.spec.createGapCursor;
}
function a0(n) {
  for (let e = n.depth; e >= 0; e--) {
    let t = n.index(e), r = n.node(e);
    if (t == 0) {
      if (r.type.spec.isolating)
        return !0;
      continue;
    }
    for (let i = r.child(t - 1); ; i = i.lastChild) {
      if (i.childCount == 0 && !i.inlineContent || Mf(i.type))
        return !0;
      if (i.inlineContent)
        return !1;
    }
  }
  return !0;
}
function c0(n) {
  for (let e = n.depth; e >= 0; e--) {
    let t = n.indexAfter(e), r = n.node(e);
    if (t == r.childCount) {
      if (r.type.spec.isolating)
        return !0;
      continue;
    }
    for (let i = r.child(t); ; i = i.firstChild) {
      if (i.childCount == 0 && !i.inlineContent || Mf(i.type))
        return !0;
      if (i.inlineContent)
        return !1;
    }
  }
  return !0;
}
function u0() {
  return new me({
    props: {
      decorations: p0,
      createSelectionBetween(n, e, t) {
        return e.pos == t.pos && ae.valid(t) ? new ae(t) : null;
      },
      handleClick: f0,
      handleKeyDown: d0,
      handleDOMEvents: { beforeinput: h0 }
    }
  });
}
const d0 = Pl({
  ArrowLeft: pi("horiz", -1),
  ArrowRight: pi("horiz", 1),
  ArrowUp: pi("vert", -1),
  ArrowDown: pi("vert", 1)
});
function pi(n, e) {
  const t = n == "vert" ? e > 0 ? "down" : "up" : e > 0 ? "right" : "left";
  return function(r, i, s) {
    let o = r.selection, l = e > 0 ? o.$to : o.$from, a = o.empty;
    if (o instanceof P) {
      if (!s.endOfTextblock(t) || l.depth == 0)
        return !1;
      a = !1, l = r.doc.resolve(e > 0 ? l.after() : l.before());
    }
    let c = ae.findGapCursorFrom(l, e, a);
    return c ? (i && i(r.tr.setSelection(new ae(c))), !0) : !1;
  };
}
function f0(n, e, t) {
  if (!n || !n.editable)
    return !1;
  let r = n.state.doc.resolve(e);
  if (!ae.valid(r))
    return !1;
  let i = n.posAtCoords({ left: t.clientX, top: t.clientY });
  return i && i.inside > -1 && D.isSelectable(n.state.doc.nodeAt(i.inside)) ? !1 : (n.dispatch(n.state.tr.setSelection(new ae(r))), !0);
}
function h0(n, e) {
  if (e.inputType != "insertCompositionText" || !(n.state.selection instanceof ae))
    return !1;
  let { $from: t } = n.state.selection, r = t.parent.contentMatchAt(t.index()).findWrapping(n.state.schema.nodes.text);
  if (!r)
    return !1;
  let i = x.empty;
  for (let o = r.length - 1; o >= 0; o--)
    i = x.from(r[o].createAndFill(null, i));
  let s = n.state.tr.replace(t.pos, t.pos, new O(i, 0, 0));
  return s.setSelection(P.near(s.doc.resolve(t.pos + 1))), n.dispatch(s), !1;
}
function p0(n) {
  if (!(n.selection instanceof ae))
    return null;
  let e = document.createElement("div");
  return e.className = "ProseMirror-gapcursor", ie.create(n.doc, [_e.widget(n.selection.head, e, { key: "gapcursor" })]);
}
const m0 = pe.create({
  name: "gapCursor",
  addProseMirrorPlugins() {
    return [
      u0()
    ];
  },
  extendNodeSchema(n) {
    var e;
    const t = {
      name: n.name,
      options: n.options,
      storage: n.storage
    };
    return {
      allowGapCursor: (e = $(R(n, "allowGapCursor", t))) !== null && e !== void 0 ? e : null
    };
  }
}), g0 = Se.create({
  name: "hardBreak",
  addOptions() {
    return {
      keepMarks: !0,
      HTMLAttributes: {}
    };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [
      { tag: "br" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["br", J(this.options.HTMLAttributes, n)];
  },
  renderText() {
    return `
`;
  },
  addCommands() {
    return {
      setHardBreak: () => ({ commands: n, chain: e, state: t, editor: r }) => n.first([
        () => n.exitCode(),
        () => n.command(() => {
          const { selection: i, storedMarks: s } = t;
          if (i.$from.parent.type.spec.isolating)
            return !1;
          const { keepMarks: o } = this.options, { splittableMarks: l } = r.extensionManager, a = s || i.$to.parentOffset && i.$from.marks();
          return e().insertContent({ type: this.name }).command(({ tr: c, dispatch: u }) => {
            if (u && a && o) {
              const d = a.filter((f) => l.includes(f.type.name));
              c.ensureMarks(d);
            }
            return !0;
          }).run();
        })
      ])
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak()
    };
  }
}), y0 = Se.create({
  name: "heading",
  addOptions() {
    return {
      levels: [1, 2, 3, 4, 5, 6],
      HTMLAttributes: {}
    };
  },
  content: "inline*",
  group: "block",
  defining: !0,
  addAttributes() {
    return {
      level: {
        default: 1,
        rendered: !1
      }
    };
  },
  parseHTML() {
    return this.options.levels.map((n) => ({
      tag: `h${n}`,
      attrs: { level: n }
    }));
  },
  renderHTML({ node: n, HTMLAttributes: e }) {
    return [`h${this.options.levels.includes(n.attrs.level) ? n.attrs.level : this.options.levels[0]}`, J(this.options.HTMLAttributes, e), 0];
  },
  addCommands() {
    return {
      setHeading: (n) => ({ commands: e }) => this.options.levels.includes(n.level) ? e.setNode(this.name, n) : !1,
      toggleHeading: (n) => ({ commands: e }) => this.options.levels.includes(n.level) ? e.toggleNode(this.name, "paragraph", n) : !1
    };
  },
  addKeyboardShortcuts() {
    return this.options.levels.reduce((n, e) => ({
      ...n,
      [`Mod-Alt-${e}`]: () => this.editor.commands.toggleHeading({ level: e })
    }), {});
  },
  addInputRules() {
    return this.options.levels.map((n) => il({
      find: new RegExp(`^(#{${Math.min(...this.options.levels)},${n}})\\s$`),
      type: this.type,
      getAttributes: {
        level: n
      }
    }));
  }
});
var Wi = 200, Ee = function() {
};
Ee.prototype.append = function(e) {
  return e.length ? (e = Ee.from(e), !this.length && e || e.length < Wi && this.leafAppend(e) || this.length < Wi && e.leafPrepend(this) || this.appendInner(e)) : this;
};
Ee.prototype.prepend = function(e) {
  return e.length ? Ee.from(e).append(this) : this;
};
Ee.prototype.appendInner = function(e) {
  return new b0(this, e);
};
Ee.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? Ee.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
Ee.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
Ee.prototype.forEach = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length), t <= r ? this.forEachInner(e, t, r, 0) : this.forEachInvertedInner(e, t, r, 0);
};
Ee.prototype.map = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length);
  var i = [];
  return this.forEach(function(s, o) {
    return i.push(e(s, o));
  }, t, r), i;
};
Ee.from = function(e) {
  return e instanceof Ee ? e : e && e.length ? new vf(e) : Ee.empty;
};
var vf = /* @__PURE__ */ (function(n) {
  function e(r) {
    n.call(this), this.values = r;
  }
  n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e;
  var t = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return e.prototype.flatten = function() {
    return this.values;
  }, e.prototype.sliceInner = function(i, s) {
    return i == 0 && s == this.length ? this : new e(this.values.slice(i, s));
  }, e.prototype.getInner = function(i) {
    return this.values[i];
  }, e.prototype.forEachInner = function(i, s, o, l) {
    for (var a = s; a < o; a++)
      if (i(this.values[a], l + a) === !1)
        return !1;
  }, e.prototype.forEachInvertedInner = function(i, s, o, l) {
    for (var a = s - 1; a >= o; a--)
      if (i(this.values[a], l + a) === !1)
        return !1;
  }, e.prototype.leafAppend = function(i) {
    if (this.length + i.length <= Wi)
      return new e(this.values.concat(i.flatten()));
  }, e.prototype.leafPrepend = function(i) {
    if (this.length + i.length <= Wi)
      return new e(i.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(Ee);
Ee.empty = new vf([]);
var b0 = /* @__PURE__ */ (function(n) {
  function e(t, r) {
    n.call(this), this.left = t, this.right = r, this.length = t.length + r.length, this.depth = Math.max(t.depth, r.depth) + 1;
  }
  return n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, e.prototype.getInner = function(r) {
    return r < this.left.length ? this.left.get(r) : this.right.get(r - this.left.length);
  }, e.prototype.forEachInner = function(r, i, s, o) {
    var l = this.left.length;
    if (i < l && this.left.forEachInner(r, i, Math.min(s, l), o) === !1 || s > l && this.right.forEachInner(r, Math.max(i - l, 0), Math.min(this.length, s) - l, o + l) === !1)
      return !1;
  }, e.prototype.forEachInvertedInner = function(r, i, s, o) {
    var l = this.left.length;
    if (i > l && this.right.forEachInvertedInner(r, i - l, Math.max(s, l) - l, o + l) === !1 || s < l && this.left.forEachInvertedInner(r, Math.min(i, l), s, o) === !1)
      return !1;
  }, e.prototype.sliceInner = function(r, i) {
    if (r == 0 && i == this.length)
      return this;
    var s = this.left.length;
    return i <= s ? this.left.slice(r, i) : r >= s ? this.right.slice(r - s, i - s) : this.left.slice(r, s).append(this.right.slice(0, i - s));
  }, e.prototype.leafAppend = function(r) {
    var i = this.right.leafAppend(r);
    if (i)
      return new e(this.left, i);
  }, e.prototype.leafPrepend = function(r) {
    var i = this.left.leafPrepend(r);
    if (i)
      return new e(i, this.right);
  }, e.prototype.appendInner = function(r) {
    return this.left.depth >= Math.max(this.right.depth, r.depth) + 1 ? new e(this.left, new e(this.right, r)) : new e(this, r);
  }, e;
})(Ee);
const k0 = 500;
class rt {
  constructor(e, t) {
    this.items = e, this.eventCount = t;
  }
  // Pop the latest event off the branch's history and apply it
  // to a document transform.
  popEvent(e, t) {
    if (this.eventCount == 0)
      return null;
    let r = this.items.length;
    for (; ; r--)
      if (this.items.get(r - 1).selection) {
        --r;
        break;
      }
    let i, s;
    t && (i = this.remapping(r, this.items.length), s = i.maps.length);
    let o = e.tr, l, a, c = [], u = [];
    return this.items.forEach((d, f) => {
      if (!d.step) {
        i || (i = this.remapping(r, f + 1), s = i.maps.length), s--, u.push(d);
        return;
      }
      if (i) {
        u.push(new dt(d.map));
        let h = d.step.map(i.slice(s)), m;
        h && o.maybeStep(h).doc && (m = o.mapping.maps[o.mapping.maps.length - 1], c.push(new dt(m, void 0, void 0, c.length + u.length))), s--, m && i.appendMap(m, s);
      } else
        o.maybeStep(d.step);
      if (d.selection)
        return l = i ? d.selection.map(i.slice(s)) : d.selection, a = new rt(this.items.slice(0, r).append(u.reverse().concat(c)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: a, transform: o, selection: l };
  }
  // Create a new branch with the given transform added.
  addTransform(e, t, r, i) {
    let s = [], o = this.eventCount, l = this.items, a = !i && l.length ? l.get(l.length - 1) : null;
    for (let u = 0; u < e.steps.length; u++) {
      let d = e.steps[u].invert(e.docs[u]), f = new dt(e.mapping.maps[u], d, t), h;
      (h = a && a.merge(f)) && (f = h, u ? s.pop() : l = l.slice(0, l.length - 1)), s.push(f), t && (o++, t = void 0), i || (a = f);
    }
    let c = o - r.depth;
    return c > w0 && (l = S0(l, c), o -= c), new rt(l.append(s), o);
  }
  remapping(e, t) {
    let r = new Nr();
    return this.items.forEach((i, s) => {
      let o = i.mirrorOffset != null && s - i.mirrorOffset >= e ? r.maps.length - i.mirrorOffset : void 0;
      r.appendMap(i.map, o);
    }, e, t), r;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new rt(this.items.append(e.map((t) => new dt(t))), this.eventCount);
  }
  // When the collab module receives remote changes, the history has
  // to know about those, so that it can adjust the steps that were
  // rebased on top of the remote changes, and include the position
  // maps for the remote changes in its array of items.
  rebased(e, t) {
    if (!this.eventCount)
      return this;
    t = Math.min(this.items.length, t);
    let r = [], i = this.items.length - t, s = e.mapping, o = e.steps.length, l = this.eventCount;
    this.items.forEach((f) => {
      f.selection && l--;
    }, i);
    let a = t;
    this.items.forEach((f) => {
      let h = s.getMirror(--a);
      if (h == null)
        return;
      o = Math.min(o, h);
      let m = s.maps[h];
      if (f.step) {
        let g = e.steps[h].invert(e.docs[h]), y = f.selection && f.selection.map(s.slice(a + 1, h));
        y && l++, r.push(new dt(m, g, y));
      } else
        r.push(new dt(m));
    }, i);
    let c = [];
    for (let f = t; f < o; f++)
      c.push(new dt(s.maps[f]));
    let u = this.items.slice(0, i).append(c).append(r), d = new rt(u, l);
    return d.emptyItemCount() > k0 && (d = d.compress(this.items.length - r.length)), d;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((t) => {
      t.step || e++;
    }), e;
  }
  // Compressing a branch means rewriting it to push the air (map-only
  // items) out. During collaboration, these naturally accumulate
  // because each remote change adds one. The `upto` argument is used
  // to ensure that only the items below a given level are compressed,
  // because `rebased` relies on a clean, untouched set of items in
  // order to associate old items with rebased steps.
  compress(e = this.items.length) {
    let t = this.remapping(0, e), r = t.maps.length, i = [], s = 0;
    return this.items.forEach((o, l) => {
      if (l >= e)
        i.push(o), o.selection && s++;
      else if (o.step) {
        let a = o.step.map(t.slice(r)), c = a && a.getMap();
        if (r--, c && t.appendMap(c, r), a) {
          let u = o.selection && o.selection.map(t.slice(r));
          u && s++;
          let d = new dt(c.invert(), a, u), f, h = i.length - 1;
          (f = i.length && i[h].merge(d)) ? i[h] = f : i.push(d);
        }
      } else o.map && r--;
    }, this.items.length, 0), new rt(Ee.from(i.reverse()), s);
  }
}
rt.empty = new rt(Ee.empty, 0);
function S0(n, e) {
  let t;
  return n.forEach((r, i) => {
    if (r.selection && e-- == 0)
      return t = i, !1;
  }), n.slice(t);
}
class dt {
  constructor(e, t, r, i) {
    this.map = e, this.step = t, this.selection = r, this.mirrorOffset = i;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t)
        return new dt(t.getMap().invert(), t, this.selection);
    }
  }
}
class Nt {
  constructor(e, t, r, i, s, o) {
    this.done = e, this.undone = t, this.prevRanges = r, this.prevTime = i, this.prevComposition = s, this.selectionMoved = o;
  }
}
const w0 = 20;
function x0(n, e, t, r) {
  let i = t.getMeta(bn), s;
  if (i)
    return i.historyState;
  t.getMeta(A0) && (n = new Nt(n.done, n.undone, null, 0, -1, n.selectionMoved));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n.selectionMoved || !t.selectionSet ? n : new Nt(n.done, n.undone, n.prevRanges, n.prevTime, n.prevComposition, !0);
  if (o && o.getMeta(bn))
    return o.getMeta(bn).redo ? new Nt(n.done.addTransform(t, void 0, r, Ai(e)), n.undone, jc(t.mapping.maps), n.prevTime, n.prevComposition, n.selectionMoved) : new Nt(n.done, n.undone.addTransform(t, void 0, r, Ai(e)), null, n.prevTime, n.prevComposition, n.selectionMoved);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let l = t.getMeta("composition"), a = n.prevTime == 0 || !o && n.prevComposition != l && (n.prevTime < (t.time || 0) - r.newGroupDelay || !C0(t, n.prevRanges)), c = o ? bo(n.prevRanges, t.mapping) : jc(t.mapping.maps), u = n.done.addTransform(t, a ? e.selection.getBookmark() : void 0, r, Ai(e));
    return new Nt(u, rt.empty, c, t.time, l ?? n.prevComposition, !1);
  } else return (s = t.getMeta("rebased")) ? new Nt(n.done.rebased(t, s), n.undone.rebased(t, s), bo(n.prevRanges, t.mapping), n.prevTime, n.prevComposition, n.selectionMoved) : new Nt(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), bo(n.prevRanges, t.mapping), n.prevTime, n.prevComposition, n.selectionMoved);
}
function C0(n, e) {
  if (!e)
    return !1;
  if (!n.docChanged)
    return !0;
  let t = !1;
  return n.mapping.maps[0].forEach((r, i) => {
    for (let s = 0; s < e.length; s += 2)
      r <= e[s + 1] && i >= e[s] && (t = !0);
  }), t;
}
function jc(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--)
    n[t].forEach((r, i, s, o) => e.push(s, o));
  return e;
}
function bo(n, e) {
  if (!n)
    return null;
  let t = [];
  for (let r = 0; r < n.length; r += 2) {
    let i = e.map(n[r], 1), s = e.map(n[r + 1], -1);
    i <= s && t.push(i, s);
  }
  return t;
}
function T0(n, e) {
  for (let t = 0; t < e.steps.length; t++) {
    let r = e.mapping.maps[t], i = -1;
    if (r.forEach((s, o) => i = o), i < 0) {
      let s = e.steps[t];
      (s instanceof gt || s instanceof yt) && (i = s.to);
    }
    if (i > -1)
      return H.near(n.doc.resolve(i));
  }
  return n.selection;
}
function E0(n, e, t) {
  let r = Ai(e), i = bn.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, r);
  if (!s)
    return null;
  let o = s.selection.resolve(s.transform.doc), l = (t ? n.done : n.undone).addTransform(s.transform, (n.selectionMoved ? T0(e, s.transform) : e.selection).getBookmark(), i, r), a = new Nt(t ? l : s.remaining, t ? s.remaining : l, null, 0, -1, !0);
  return s.transform.setSelection(o).setMeta(bn, { redo: t, historyState: a });
}
let ko = !1, Kc = null;
function Ai(n) {
  let e = n.plugins;
  if (Kc != e) {
    ko = !1, Kc = e;
    for (let t = 0; t < e.length; t++)
      if (e[t].spec.historyPreserveItems) {
        ko = !0;
        break;
      }
  }
  return ko;
}
const bn = new Me("history"), A0 = new Me("closeHistory");
function M0(n = {}) {
  return n = {
    depth: n.depth || 100,
    newGroupDelay: n.newGroupDelay || 500
  }, new me({
    key: bn,
    state: {
      init() {
        return new Nt(rt.empty, rt.empty, null, 0, -1, !1);
      },
      apply(e, t, r) {
        return x0(t, r, e, n);
      }
    },
    config: n,
    props: {
      handleDOMEvents: {
        beforeinput(e, t) {
          let r = t.inputType, i = r == "historyUndo" ? Nf : r == "historyRedo" ? Rf : null;
          return !i || !e.editable ? !1 : (t.preventDefault(), i(e.state, e.dispatch));
        }
      }
    }
  });
}
function Of(n, e) {
  return (t, r) => {
    let i = bn.getState(t);
    if (!i || (n ? i.undone : i.done).eventCount == 0)
      return !1;
    if (r) {
      let s = E0(i, t, n);
      s && r(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const Nf = Of(!1, !0), Rf = Of(!0, !0), v0 = pe.create({
  name: "history",
  addOptions() {
    return {
      depth: 100,
      newGroupDelay: 500
    };
  },
  addCommands() {
    return {
      undo: () => ({ state: n, dispatch: e }) => Nf(n, e),
      redo: () => ({ state: n, dispatch: e }) => Rf(n, e)
    };
  },
  addProseMirrorPlugins() {
    return [
      M0(this.options)
    ];
  },
  addKeyboardShortcuts() {
    return {
      "Mod-z": () => this.editor.commands.undo(),
      "Shift-Mod-z": () => this.editor.commands.redo(),
      "Mod-y": () => this.editor.commands.redo(),
      // Russian keyboard layouts
      "Mod-я": () => this.editor.commands.undo(),
      "Shift-Mod-я": () => this.editor.commands.redo()
    };
  }
}), O0 = Se.create({
  name: "horizontalRule",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  group: "block",
  parseHTML() {
    return [{ tag: "hr" }];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["hr", J(this.options.HTMLAttributes, n)];
  },
  addCommands() {
    return {
      setHorizontalRule: () => ({ chain: n, state: e }) => {
        if (!$b(e, e.schema.nodes[this.name]))
          return !1;
        const { selection: t } = e, { $from: r, $to: i } = t, s = n();
        return r.parentOffset === 0 ? s.insertContentAt({
          from: Math.max(r.pos - 1, 0),
          to: i.pos
        }, {
          type: this.name
        }) : cb(t) ? s.insertContentAt(i.pos, {
          type: this.name
        }) : s.insertContent({ type: this.name }), s.command(({ tr: o, dispatch: l }) => {
          var a;
          if (l) {
            const { $to: c } = o.selection, u = c.end();
            if (c.nodeAfter)
              c.nodeAfter.isTextblock ? o.setSelection(P.create(o.doc, c.pos + 1)) : c.nodeAfter.isBlock ? o.setSelection(D.create(o.doc, c.pos)) : o.setSelection(P.create(o.doc, c.pos));
            else {
              const d = (a = c.parent.type.contentMatch.defaultType) === null || a === void 0 ? void 0 : a.create();
              d && (o.insert(u, d), o.setSelection(P.create(o.doc, u + 1)));
            }
            o.scrollIntoView();
          }
          return !0;
        }).run();
      }
    };
  },
  addInputRules() {
    return [
      Af({
        find: /^(?:---|—-|___\s|\*\*\*\s)$/,
        type: this.type
      })
    ];
  }
}), N0 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, R0 = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, L0 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, D0 = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, I0 = Ke.create({
  name: "italic",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "em"
      },
      {
        tag: "i",
        getAttrs: (n) => n.style.fontStyle !== "normal" && null
      },
      {
        style: "font-style=normal",
        clearMark: (n) => n.type.name === this.name
      },
      {
        style: "font-style=italic"
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["em", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setItalic: () => ({ commands: n }) => n.setMark(this.name),
      toggleItalic: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetItalic: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-i": () => this.editor.commands.toggleItalic(),
      "Mod-I": () => this.editor.commands.toggleItalic()
    };
  },
  addInputRules() {
    return [
      xn({
        find: N0,
        type: this.type
      }),
      xn({
        find: L0,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Zt({
        find: R0,
        type: this.type
      }),
      Zt({
        find: D0,
        type: this.type
      })
    ];
  }
}), P0 = Se.create({
  name: "listItem",
  addOptions() {
    return {
      HTMLAttributes: {},
      bulletListTypeName: "bulletList",
      orderedListTypeName: "orderedList"
    };
  },
  content: "paragraph block*",
  defining: !0,
  parseHTML() {
    return [
      {
        tag: "li"
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["li", J(this.options.HTMLAttributes, n), 0];
  },
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.commands.splitListItem(this.name),
      Tab: () => this.editor.commands.sinkListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
  }
}), B0 = "listItem", qc = "textStyle", Gc = /^(\d+)\.\s$/, _0 = Se.create({
  name: "orderedList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  addAttributes() {
    return {
      start: {
        default: 1,
        parseHTML: (n) => n.hasAttribute("start") ? parseInt(n.getAttribute("start") || "", 10) : 1
      },
      type: {
        default: null,
        parseHTML: (n) => n.getAttribute("type")
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "ol"
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    const { start: e, ...t } = n;
    return e === 1 ? ["ol", J(this.options.HTMLAttributes, t), 0] : ["ol", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      toggleOrderedList: () => ({ commands: n, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(B0, this.editor.getAttributes(qc)).run() : n.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-7": () => this.editor.commands.toggleOrderedList()
    };
  },
  addInputRules() {
    let n = Hr({
      find: Gc,
      type: this.type,
      getAttributes: (e) => ({ start: +e[1] }),
      joinPredicate: (e, t) => t.childCount + t.attrs.start === +e[1]
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (n = Hr({
      find: Gc,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: (e) => ({ start: +e[1], ...this.editor.getAttributes(qc) }),
      joinPredicate: (e, t) => t.childCount + t.attrs.start === +e[1],
      editor: this.editor
    })), [
      n
    ];
  }
}), z0 = Se.create({
  name: "paragraph",
  priority: 1e3,
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  group: "block",
  content: "inline*",
  parseHTML() {
    return [
      { tag: "p" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["p", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setParagraph: () => ({ commands: n }) => n.setNode(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-0": () => this.editor.commands.setParagraph()
    };
  }
}), F0 = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, H0 = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, $0 = Ke.create({
  name: "strike",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "s"
      },
      {
        tag: "del"
      },
      {
        tag: "strike"
      },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (n) => n.includes("line-through") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["s", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setStrike: () => ({ commands: n }) => n.setMark(this.name),
      toggleStrike: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetStrike: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-s": () => this.editor.commands.toggleStrike()
    };
  },
  addInputRules() {
    return [
      xn({
        find: F0,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Zt({
        find: H0,
        type: this.type
      })
    ];
  }
}), V0 = Se.create({
  name: "text",
  group: "inline"
}), W0 = pe.create({
  name: "starterKit",
  addExtensions() {
    const n = [];
    return this.options.bold !== !1 && n.push(Jb.configure(this.options.bold)), this.options.blockquote !== !1 && n.push(Ub.configure(this.options.blockquote)), this.options.bulletList !== !1 && n.push(Xb.configure(this.options.bulletList)), this.options.code !== !1 && n.push(e0.configure(this.options.code)), this.options.codeBlock !== !1 && n.push(r0.configure(this.options.codeBlock)), this.options.document !== !1 && n.push(i0.configure(this.options.document)), this.options.dropcursor !== !1 && n.push(l0.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && n.push(m0.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && n.push(g0.configure(this.options.hardBreak)), this.options.heading !== !1 && n.push(y0.configure(this.options.heading)), this.options.history !== !1 && n.push(v0.configure(this.options.history)), this.options.horizontalRule !== !1 && n.push(O0.configure(this.options.horizontalRule)), this.options.italic !== !1 && n.push(I0.configure(this.options.italic)), this.options.listItem !== !1 && n.push(P0.configure(this.options.listItem)), this.options.orderedList !== !1 && n.push(_0.configure(this.options.orderedList)), this.options.paragraph !== !1 && n.push(z0.configure(this.options.paragraph)), this.options.strike !== !1 && n.push($0.configure(this.options.strike)), this.options.text !== !1 && n.push(V0.configure(this.options.text)), n;
  }
}), U0 = Ke.create({
  name: "underline",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "u"
      },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (n) => n.includes("underline") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["u", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setUnderline: () => ({ commands: n }) => n.setMark(this.name),
      toggleUnderline: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetUnderline: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-u": () => this.editor.commands.toggleUnderline(),
      "Mod-U": () => this.editor.commands.toggleUnderline()
    };
  }
}), j0 = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", K0 = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", sl = "numeric", ol = "ascii", ll = "alpha", xr = "asciinumeric", hr = "alphanumeric", al = "domain", Lf = "emoji", q0 = "scheme", G0 = "slashscheme", So = "whitespace";
function J0(n, e) {
  return n in e || (e[n] = []), e[n];
}
function pn(n, e, t) {
  e[sl] && (e[xr] = !0, e[hr] = !0), e[ol] && (e[xr] = !0, e[ll] = !0), e[xr] && (e[hr] = !0), e[ll] && (e[hr] = !0), e[hr] && (e[al] = !0), e[Lf] && (e[al] = !0);
  for (const r in e) {
    const i = J0(r, t);
    i.indexOf(n) < 0 && i.push(n);
  }
}
function Y0(n, e) {
  const t = {};
  for (const r in e)
    e[r].indexOf(n) >= 0 && (t[r] = !0);
  return t;
}
function je(n = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = n;
}
je.groups = {};
je.prototype = {
  accepts() {
    return !!this.t;
  },
  /**
   * Follow an existing transition from the given input to the next state.
   * Does not mutate.
   * @param {string} input character or token type to transition on
   * @returns {?State<T>} the next state, if any
   */
  go(n) {
    const e = this, t = e.j[n];
    if (t)
      return t;
    for (let r = 0; r < e.jr.length; r++) {
      const i = e.jr[r][0], s = e.jr[r][1];
      if (s && i.test(n))
        return s;
    }
    return e.jd;
  },
  /**
   * Whether the state has a transition for the given input. Set the second
   * argument to true to only look for an exact match (and not a default or
   * regular-expression-based transition)
   * @param {string} input
   * @param {boolean} exactOnly
   */
  has(n, e = !1) {
    return e ? n in this.j : !!this.go(n);
  },
  /**
   * Short for "transition all"; create a transition from the array of items
   * in the given list to the same final resulting state.
   * @param {string | string[]} inputs Group of inputs to transition on
   * @param {Transition<T> | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   */
  ta(n, e, t, r) {
    for (let i = 0; i < n.length; i++)
      this.tt(n[i], e, t, r);
  },
  /**
   * Short for "take regexp transition"; defines a transition for this state
   * when it encounters a token which matches the given regular expression
   * @param {RegExp} regexp Regular expression transition (populate first)
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  tr(n, e, t, r) {
    r = r || je.groups;
    let i;
    return e && e.j ? i = e : (i = new je(e), t && r && pn(e, t, r)), this.jr.push([n, i]), i;
  },
  /**
   * Short for "take transitions", will take as many sequential transitions as
   * the length of the given input and returns the
   * resulting final state.
   * @param {string | string[]} input
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  ts(n, e, t, r) {
    let i = this;
    const s = n.length;
    if (!s)
      return i;
    for (let o = 0; o < s - 1; o++)
      i = i.tt(n[o]);
    return i.tt(n[s - 1], e, t, r);
  },
  /**
   * Short for "take transition", this is a method for building/working with
   * state machines.
   *
   * If a state already exists for the given input, returns it.
   *
   * If a token is specified, that state will emit that token when reached by
   * the linkify engine.
   *
   * If no state exists, it will be initialized with some default transitions
   * that resemble existing default transitions.
   *
   * If a state is given for the second argument, that state will be
   * transitioned to on the given input regardless of what that input
   * previously did.
   *
   * Specify a token group flags to define groups that this token belongs to.
   * The token will be added to corresponding entires in the given groups
   * object.
   *
   * @param {string} input character, token type to transition on
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of groups
   * @returns {State<T>} taken after the given input
   */
  tt(n, e, t, r) {
    r = r || je.groups;
    const i = this;
    if (e && e.j)
      return i.j[n] = e, e;
    const s = e;
    let o, l = i.go(n);
    if (l ? (o = new je(), Object.assign(o.j, l.j), o.jr.push.apply(o.jr, l.jr), o.jd = l.jd, o.t = l.t) : o = new je(), s) {
      if (r)
        if (o.t && typeof o.t == "string") {
          const a = Object.assign(Y0(o.t, r), t);
          pn(s, a, r);
        } else t && pn(s, t, r);
      o.t = s;
    }
    return i.j[n] = o, o;
  }
};
const W = (n, e, t, r, i) => n.ta(e, t, r, i), le = (n, e, t, r, i) => n.tr(e, t, r, i), Jc = (n, e, t, r, i) => n.ts(e, t, r, i), A = (n, e, t, r, i) => n.tt(e, t, r, i), Mt = "WORD", cl = "UWORD", Df = "ASCIINUMERICAL", If = "ALPHANUMERICAL", $r = "LOCALHOST", ul = "TLD", dl = "UTLD", Mi = "SCHEME", _n = "SLASH_SCHEME", ql = "NUM", fl = "WS", Gl = "NL", Cr = "OPENBRACE", Tr = "CLOSEBRACE", Ui = "OPENBRACKET", ji = "CLOSEBRACKET", Ki = "OPENPAREN", qi = "CLOSEPAREN", Gi = "OPENANGLEBRACKET", Ji = "CLOSEANGLEBRACKET", Yi = "FULLWIDTHLEFTPAREN", Xi = "FULLWIDTHRIGHTPAREN", Qi = "LEFTCORNERBRACKET", Zi = "RIGHTCORNERBRACKET", es = "LEFTWHITECORNERBRACKET", ts = "RIGHTWHITECORNERBRACKET", ns = "FULLWIDTHLESSTHAN", rs = "FULLWIDTHGREATERTHAN", is = "AMPERSAND", ss = "APOSTROPHE", ls = "ASTERISK", zt = "AT", as = "BACKSLASH", cs = "BACKTICK", us = "CARET", mn = "COLON", Jl = "COMMA", ds = "DOLLAR", ft = "DOT", fs = "EQUALS", Yl = "EXCLAMATION", Qe = "HYPHEN", Er = "PERCENT", hs = "PIPE", ps = "PLUS", $n = "POUND", dn = "QUERY", Xl = "QUOTE", Pf = "FULLWIDTHMIDDLEDOT", Ql = "SEMI", ht = "SLASH", Ar = "TILDE", ms = "UNDERSCORE", Bf = "EMOJI", gs = "SYM";
var _f = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ALPHANUMERICAL: If,
  AMPERSAND: is,
  APOSTROPHE: ss,
  ASCIINUMERICAL: Df,
  ASTERISK: ls,
  AT: zt,
  BACKSLASH: as,
  BACKTICK: cs,
  CARET: us,
  CLOSEANGLEBRACKET: Ji,
  CLOSEBRACE: Tr,
  CLOSEBRACKET: ji,
  CLOSEPAREN: qi,
  COLON: mn,
  COMMA: Jl,
  DOLLAR: ds,
  DOT: ft,
  EMOJI: Bf,
  EQUALS: fs,
  EXCLAMATION: Yl,
  FULLWIDTHGREATERTHAN: rs,
  FULLWIDTHLEFTPAREN: Yi,
  FULLWIDTHLESSTHAN: ns,
  FULLWIDTHMIDDLEDOT: Pf,
  FULLWIDTHRIGHTPAREN: Xi,
  HYPHEN: Qe,
  LEFTCORNERBRACKET: Qi,
  LEFTWHITECORNERBRACKET: es,
  LOCALHOST: $r,
  NL: Gl,
  NUM: ql,
  OPENANGLEBRACKET: Gi,
  OPENBRACE: Cr,
  OPENBRACKET: Ui,
  OPENPAREN: Ki,
  PERCENT: Er,
  PIPE: hs,
  PLUS: ps,
  POUND: $n,
  QUERY: dn,
  QUOTE: Xl,
  RIGHTCORNERBRACKET: Zi,
  RIGHTWHITECORNERBRACKET: ts,
  SCHEME: Mi,
  SEMI: Ql,
  SLASH: ht,
  SLASH_SCHEME: _n,
  SYM: gs,
  TILDE: Ar,
  TLD: ul,
  UNDERSCORE: ms,
  UTLD: dl,
  UWORD: cl,
  WORD: Mt,
  WS: fl
});
const Tt = /[a-z]/;
let zn = /[a-z]/i, vi = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
  zn = new RegExp("\\p{L}", "u"), vi = new RegExp("\\p{Emoji}", "u");
} catch {
}
const Et = /\d/, wo = /\s/, Yc = "\r", xo = `
`, X0 = "️", Q0 = "‍", Co = "￼";
let mi = null, gi = null;
function Z0(n = []) {
  const e = {};
  je.groups = e;
  const t = new je();
  mi == null && (mi = Xc(j0)), gi == null && (gi = Xc(K0)), A(t, "'", ss), A(t, "{", Cr), A(t, "}", Tr), A(t, "[", Ui), A(t, "]", ji), A(t, "(", Ki), A(t, ")", qi), A(t, "<", Gi), A(t, ">", Ji), A(t, "（", Yi), A(t, "）", Xi), A(t, "「", Qi), A(t, "」", Zi), A(t, "『", es), A(t, "』", ts), A(t, "＜", ns), A(t, "＞", rs), A(t, "&", is), A(t, "*", ls), A(t, "@", zt), A(t, "`", cs), A(t, "^", us), A(t, ":", mn), A(t, ",", Jl), A(t, "$", ds), A(t, ".", ft), A(t, "=", fs), A(t, "!", Yl), A(t, "-", Qe), A(t, "%", Er), A(t, "|", hs), A(t, "+", ps), A(t, "#", $n), A(t, "?", dn), A(t, '"', Xl), A(t, "/", ht), A(t, ";", Ql), A(t, "~", Ar), A(t, "_", ms), A(t, "\\", as), A(t, "・", Pf);
  const r = le(t, Et, ql, {
    [sl]: !0
  });
  le(r, Et, r);
  const i = le(r, Tt, Df, {
    [xr]: !0
  }), s = le(r, zn, If, {
    [hr]: !0
  }), o = le(t, Tt, Mt, {
    [ol]: !0
  });
  le(o, Et, i), le(o, Tt, o), le(i, Et, i), le(i, Tt, i);
  const l = le(t, zn, cl, {
    [ll]: !0
  });
  le(l, Tt), le(l, Et, s), le(l, zn, l), le(s, Et, s), le(s, Tt), le(s, zn, s);
  const a = A(t, xo, Gl, {
    [So]: !0
  }), c = A(t, Yc, fl, {
    [So]: !0
  }), u = le(t, wo, fl, {
    [So]: !0
  });
  A(t, Co, u), A(c, xo, a), A(c, Co, u), le(c, wo, u), A(u, Yc), A(u, xo), le(u, wo, u), A(u, Co, u);
  const d = le(t, vi, Bf, {
    [Lf]: !0
  });
  A(d, "#"), le(d, vi, d), A(d, X0, d);
  const f = A(d, Q0);
  A(f, "#"), le(f, vi, d);
  const h = [[Tt, o], [Et, i]], m = [[Tt, null], [zn, l], [Et, s]];
  for (let g = 0; g < mi.length; g++)
    Pt(t, mi[g], ul, Mt, h);
  for (let g = 0; g < gi.length; g++)
    Pt(t, gi[g], dl, cl, m);
  pn(ul, {
    tld: !0,
    ascii: !0
  }, e), pn(dl, {
    utld: !0,
    alpha: !0
  }, e), Pt(t, "file", Mi, Mt, h), Pt(t, "mailto", Mi, Mt, h), Pt(t, "http", _n, Mt, h), Pt(t, "https", _n, Mt, h), Pt(t, "ftp", _n, Mt, h), Pt(t, "ftps", _n, Mt, h), pn(Mi, {
    scheme: !0,
    ascii: !0
  }, e), pn(_n, {
    slashscheme: !0,
    ascii: !0
  }, e), n = n.sort((g, y) => g[0] > y[0] ? 1 : -1);
  for (let g = 0; g < n.length; g++) {
    const y = n[g][0], E = n[g][1] ? {
      [q0]: !0
    } : {
      [G0]: !0
    };
    y.indexOf("-") >= 0 ? E[al] = !0 : Tt.test(y) ? Et.test(y) ? E[xr] = !0 : E[ol] = !0 : E[sl] = !0, Jc(t, y, y, E);
  }
  return Jc(t, "localhost", $r, {
    ascii: !0
  }), t.jd = new je(gs), {
    start: t,
    tokens: Object.assign({
      groups: e
    }, _f)
  };
}
function zf(n, e) {
  const t = e1(e.replace(/[A-Z]/g, (l) => l.toLowerCase())), r = t.length, i = [];
  let s = 0, o = 0;
  for (; o < r; ) {
    let l = n, a = null, c = 0, u = null, d = -1, f = -1;
    for (; o < r && (a = l.go(t[o])); )
      l = a, l.accepts() ? (d = 0, f = 0, u = l) : d >= 0 && (d += t[o].length, f++), c += t[o].length, s += t[o].length, o++;
    s -= d, o -= f, c -= d, i.push({
      t: u.t,
      // token type/name
      v: e.slice(s - c, s),
      // string value
      s: s - c,
      // start index
      e: s
      // end index (excluding)
    });
  }
  return i;
}
function e1(n) {
  const e = [], t = n.length;
  let r = 0;
  for (; r < t; ) {
    let i = n.charCodeAt(r), s, o = i < 55296 || i > 56319 || r + 1 === t || (s = n.charCodeAt(r + 1)) < 56320 || s > 57343 ? n[r] : n.slice(r, r + 2);
    e.push(o), r += o.length;
  }
  return e;
}
function Pt(n, e, t, r, i) {
  let s;
  const o = e.length;
  for (let l = 0; l < o - 1; l++) {
    const a = e[l];
    n.j[a] ? s = n.j[a] : (s = new je(r), s.jr = i.slice(), n.j[a] = s), n = s;
  }
  return s = new je(t), s.jr = i.slice(), n.j[e[o - 1]] = s, s;
}
function Xc(n) {
  const e = [], t = [];
  let r = 0, i = "0123456789";
  for (; r < n.length; ) {
    let s = 0;
    for (; i.indexOf(n[r + s]) >= 0; )
      s++;
    if (s > 0) {
      e.push(t.join(""));
      for (let o = parseInt(n.substring(r, r + s), 10); o > 0; o--)
        t.pop();
      r += s;
    } else
      t.push(n[r]), r++;
  }
  return e;
}
const Vr = {
  defaultProtocol: "http",
  events: null,
  format: Qc,
  formatHref: Qc,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  ignoreClasses: [],
  render: null
};
function Zl(n, e = null) {
  let t = Object.assign({}, Vr);
  n && (t = Object.assign(t, n instanceof Zl ? n.o : n));
  const r = t.ignoreTags, i = [];
  for (let s = 0; s < r.length; s++)
    i.push(r[s].toUpperCase());
  this.o = t, e && (this.defaultRender = e), this.ignoreTags = i, this.ignoreClasses = t.ignoreClasses.slice();
}
Zl.prototype = {
  o: Vr,
  /**
   * @type string[]
   */
  ignoreTags: [],
  /**
   * @type string[]
   */
  ignoreClasses: [],
  /**
   * Returns whether a whitespace-separated class attribute contains an
   * ignored class name.
   * @param {unknown} classNames
   * @returns {boolean}
   */
  isIgnoredClass(n) {
    if (typeof n != "string" || this.ignoreClasses.length === 0)
      return !1;
    const e = n.split(/\s+/);
    for (let t = 0; t < e.length; t++)
      if (this.ignoreClasses.indexOf(e[t]) >= 0)
        return !0;
    return !1;
  },
  /**
   * @param {IntermediateRepresentation} ir
   * @returns {any}
   */
  defaultRender(n) {
    return n;
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options.
   * @param {MultiToken} token
   * @returns {boolean}
   */
  check(n) {
    return this.get("validate", n.toString(), n);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params. If operator and token are specified and the target option is
   * callable, automatically calls the function with the given argument.
   * @template {keyof Opts} K
   * @param {K} key Name of option to use
   * @param {string} [operator] will be passed to the target option if it's a
   * function. If not specified, RAW function value gets returned
   * @param {MultiToken} [token] The token from linkify.tokenize
   * @returns {Opts[K] | any}
   */
  get(n, e, t) {
    const r = e != null;
    let i = this.o[n];
    return i && (typeof i == "object" ? (i = t.t in i ? i[t.t] : Vr[n], typeof i == "function" && r && (i = i(e, t))) : typeof i == "function" && r && (i = i(e, t.t, t)), i);
  },
  /**
   * @template {keyof Opts} L
   * @param {L} key Name of options object to use
   * @param {string} [operator]
   * @param {MultiToken} [token]
   * @returns {Opts[L] | any}
   */
  getObj(n, e, t) {
    let r = this.o[n];
    return typeof r == "function" && e != null && (r = r(e, t.t, t)), r;
  },
  /**
   * Convert the given token to a rendered element that may be added to the
   * calling-interface's DOM
   * @param {MultiToken} token Token to render to an HTML element
   * @returns {any} Render result; e.g., HTML string, DOM element, React
   *   Component, etc.
   */
  render(n) {
    const e = n.render(this);
    return (this.get("render", null, n) || this.defaultRender)(e, n.t, n);
  }
};
function Qc(n) {
  return n;
}
function Ff(n, e) {
  this.t = "token", this.v = n, this.tk = e;
}
Ff.prototype = {
  isLink: !1,
  /**
   * Return the string this token represents.
   * @return {string}
   */
  toString() {
    return this.v;
  },
  /**
   * What should the value for this token be in the `href` HTML attribute?
   * Returns the `.toString` value by default.
   * @param {string} [scheme]
   * @return {string}
   */
  toHref(n) {
    return this.toString();
  },
  /**
   * @param {Options} options Formatting options
   * @returns {string}
   */
  toFormattedString(n) {
    const e = this.toString(), t = n.get("truncate", e, this), r = n.get("format", e, this);
    return t && r.length > t ? r.substring(0, t) + "…" : r;
  },
  /**
   *
   * @param {Options} options
   * @returns {string}
   */
  toFormattedHref(n) {
    return n.get("formatHref", this.toHref(n.get("defaultProtocol")), this);
  },
  /**
   * The start index of this token in the original input string
   * @returns {number}
   */
  startIndex() {
    return this.tk[0].s;
  },
  /**
   * The end index of this token in the original input string (up to this
   * index but not including it)
   * @returns {number}
   */
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  /**
  	Returns an object  of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {string} [protocol] `'http'` by default
  */
  toObject(n = Vr.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(n),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   *
   * @param {Options} options Formatting option
   */
  toFormattedObject(n) {
    return {
      type: this.t,
      value: this.toFormattedString(n),
      isLink: this.isLink,
      href: this.toFormattedHref(n),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   * Whether this token should be rendered as a link according to the given options
   * @param {Options} options
   * @returns {boolean}
   */
  validate(n) {
    return n.get("validate", this.toString(), this);
  },
  /**
   * Return an object that represents how this link should be rendered.
   * @param {Options} options Formattinng options
   */
  render(n) {
    const e = this, t = this.toHref(n.get("defaultProtocol")), r = n.get("formatHref", t, this), i = n.get("tagName", t, e), s = this.toFormattedString(n), o = {}, l = n.get("className", t, e), a = n.get("target", t, e), c = n.get("rel", t, e), u = n.getObj("attributes", t, e), d = n.getObj("events", t, e);
    return o.href = r, l && (o.class = l), a && (o.target = a), c && (o.rel = c), u && Object.assign(o, u), {
      tagName: i,
      attributes: o,
      content: s,
      eventListeners: d
    };
  }
};
function Ds(n, e) {
  class t extends Ff {
    constructor(i, s) {
      super(i, s), this.t = n;
    }
  }
  for (const r in e)
    t.prototype[r] = e[r];
  return t.t = n, t;
}
const t1 = Ds("email", {
  isLink: !0,
  toHref() {
    return "mailto:" + this.toString();
  }
}), Zc = Ds("text"), n1 = Ds("nl"), yi = Ds("url", {
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@param {string} [scheme] default scheme (e.g., 'https')
  	@return {string} the full href
  */
  toHref(n = Vr.defaultProtocol) {
    return this.hasProtocol() ? this.v : `${n}://${this.v}`;
  },
  /**
   * Check whether this URL token has a protocol
   * @return {boolean}
   */
  hasProtocol() {
    const n = this.tk;
    return n.length >= 2 && n[0].t !== $r && n[1].t === mn;
  }
}), Ye = (n) => new je(n);
function r1({
  groups: n
}) {
  const e = n.domain.concat([is, ls, zt, as, cs, us, ds, fs, Qe, ql, Er, hs, ps, $n, ht, gs, Ar, ms]), t = [ss, mn, Jl, ft, Yl, Er, dn, Xl, Ql, Gi, Ji, Cr, Tr, ji, Ui, Ki, qi, Yi, Xi, Qi, Zi, es, ts, ns, rs], r = [is, ss, ls, as, cs, us, ds, fs, Qe, Cr, Tr, Er, hs, ps, $n, dn, ht, gs, Ar, ms], i = Ye(), s = A(i, Ar);
  W(s, r, s), W(s, n.domain, s);
  const o = Ye(), l = Ye(), a = Ye();
  W(i, n.domain, o), W(i, n.scheme, l), W(i, n.slashscheme, a), W(o, r, s), W(o, n.domain, o);
  const c = A(o, zt);
  A(s, zt, c), A(l, zt, c), A(a, zt, c);
  const u = A(s, ft);
  W(u, r, s), W(u, n.domain, s);
  const d = Ye();
  W(c, n.domain, d), W(d, n.domain, d);
  const f = A(d, ft);
  W(f, n.domain, d);
  const h = Ye(t1);
  W(f, n.tld, h), W(f, n.utld, h), A(c, $r, h);
  const m = A(d, Qe);
  A(m, Qe, m), W(m, n.domain, d), W(h, n.domain, d), A(h, ft, f), A(h, Qe, m);
  const g = A(o, Qe), y = A(o, ft);
  A(g, Qe, g), W(g, n.domain, o), W(y, r, s), W(y, n.domain, o);
  const b = Ye(yi);
  W(y, n.tld, b), W(y, n.utld, b), W(b, n.domain, o), W(b, r, s), A(b, ft, y), A(b, Qe, g), A(b, zt, c);
  const E = A(b, mn), C = Ye(yi);
  W(E, n.numeric, C);
  const L = Ye(yi), I = Ye();
  W(L, e, L), W(L, t, I), W(I, e, L), W(I, t, I), A(b, ht, L), A(C, ht, L), A(b, dn, I), A(b, $n, L), A(C, dn, I), A(C, $n, L);
  const V = A(l, mn), K = A(a, mn), v = A(K, ht), U = A(v, ht);
  W(l, n.domain, o), A(l, ft, y), A(l, Qe, g), W(a, n.domain, o), A(a, ft, y), A(a, Qe, g), W(V, n.domain, L), A(V, ht, L), A(V, dn, L), W(U, n.domain, L), W(U, e, L), A(U, ht, L);
  const ue = [
    [Cr, Tr],
    // {}
    [Ui, ji],
    // []
    [Ki, qi],
    // ()
    [Gi, Ji],
    // <>
    [Yi, Xi],
    // （）
    [Qi, Zi],
    // 「」
    [es, ts],
    // 『』
    [ns, rs]
    // ＜＞
  ];
  for (let et = 0; et < ue.length; et++) {
    const [An, ee] = ue[et], Fe = A(L, An);
    A(I, An, Fe);
    const qe = Ye(yi);
    W(Fe, e, qe);
    const T = Ye();
    W(Fe, t, T), A(Fe, ee, L), W(qe, e, qe), W(qe, t, T), W(T, e, qe), W(T, t, T), A(qe, ee, L), A(T, ee, L);
  }
  return A(i, $r, b), A(i, Gl, n1), {
    start: i,
    tokens: _f
  };
}
function i1(n, e, t) {
  let r = t.length, i = 0, s = [], o = [];
  const l = [];
  for (; i < r; ) {
    let a = n, c = null, u = null, d = 0, f = null, h = -1, m = [];
    for (; i < r && !(c = a.go(t[i].t)); )
      o.push(t[i++]);
    for (; i < r && (u = c || a.go(t[i].t)); )
      if (c = null, a = u, i++, d++, a.accepts())
        h = 0, f = a, m = [];
      else if (h >= 0 && h++, m.push(a), l[i] && l[i].has(a))
        break;
    for (let g = 0, y = i - m.length + 1; g < m.length; g++, y++)
      (l[y] || (l[y] = /* @__PURE__ */ new Set())).add(m[g]);
    if (h < 0)
      i -= d, i < r && (o.push(t[i]), i++);
    else {
      o.length > 0 && (s.push(To(Zc, e, o)), o = []), i -= h, d -= h;
      const g = f.t, y = t.slice(i - d, i);
      s.push(To(g, e, y));
    }
  }
  return o.length > 0 && s.push(To(Zc, e, o)), s;
}
function To(n, e, t) {
  const r = t[0].s, i = t[t.length - 1].e, s = e.slice(r, i);
  return new n(s, t);
}
const s1 = typeof console < "u" && console && console.warn || (() => {
}), o1 = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", te = {
  scanner: null,
  parser: null,
  tokenQueue: [],
  pluginQueue: [],
  customSchemes: [],
  initialized: !1
};
function l1() {
  return je.groups = {}, te.scanner = null, te.parser = null, te.tokenQueue = [], te.pluginQueue = [], te.customSchemes = [], te.initialized = !1, te;
}
function eu(n, e = !1) {
  if (te.initialized && s1(`linkifyjs: already initialized - will not register custom scheme "${n}" ${o1}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(n))
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  te.customSchemes.push([n, e]);
}
function a1() {
  te.scanner = Z0(te.customSchemes);
  for (let n = 0; n < te.tokenQueue.length; n++)
    te.tokenQueue[n][1]({
      scanner: te.scanner
    });
  te.parser = r1(te.scanner.tokens);
  for (let n = 0; n < te.pluginQueue.length; n++)
    te.pluginQueue[n][1]({
      scanner: te.scanner,
      parser: te.parser
    });
  return te.initialized = !0, te;
}
function ea(n) {
  return te.initialized || a1(), i1(te.parser.start, n, zf(te.scanner.start, n));
}
ea.scan = zf;
function Hf(n, e = null, t = null) {
  if (e && typeof e == "object") {
    if (t)
      throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    t = e, e = null;
  }
  const r = new Zl(t), i = ea(n), s = [];
  for (let o = 0; o < i.length; o++) {
    const l = i[o];
    l.isLink && (!e || l.t === e) && r.check(l) && s.push(l.toFormattedObject(r));
  }
  return s;
}
const ta = "[\0-   ᠎ -\u2029 　]", c1 = new RegExp(ta), u1 = new RegExp(`${ta}$`), d1 = new RegExp(ta, "g");
function f1(n) {
  return n.length === 1 ? n[0].isLink : n.length === 3 && n[1].isLink ? ["()", "[]"].includes(n[0].value + n[2].value) : !1;
}
function h1(n) {
  return new me({
    key: new Me("autolink"),
    appendTransaction: (e, t, r) => {
      const i = e.some((c) => c.docChanged) && !t.doc.eq(r.doc), s = e.some((c) => c.getMeta("preventAutolink"));
      if (!i || s)
        return;
      const { tr: o } = r, l = eb(t.doc, [...e]);
      if (lb(l).forEach(({ newRange: c }) => {
        const u = nb(r.doc, c, (h) => h.isTextblock);
        let d, f;
        if (u.length > 1)
          d = u[0], f = r.doc.textBetween(d.pos, d.pos + d.node.nodeSize, void 0, " ");
        else if (u.length) {
          const h = r.doc.textBetween(c.from, c.to, " ", " ");
          if (!u1.test(h))
            return;
          d = u[0], f = r.doc.textBetween(d.pos, c.to, void 0, " ");
        }
        if (d && f) {
          const h = f.split(c1).filter(Boolean);
          if (h.length <= 0)
            return !1;
          const m = h[h.length - 1], g = d.pos + f.lastIndexOf(m);
          if (!m)
            return !1;
          const y = ea(m).map((b) => b.toObject(n.defaultProtocol));
          if (!f1(y))
            return !1;
          y.filter((b) => b.isLink).map((b) => ({
            ...b,
            from: g + b.start + 1,
            to: g + b.end + 1
          })).filter((b) => r.schema.marks.code ? !r.doc.rangeHasMark(b.from, b.to, r.schema.marks.code) : !0).filter((b) => n.validate(b.value)).filter((b) => n.shouldAutoLink(b.value)).forEach((b) => {
            jl(b.from, b.to, r.doc).some((E) => E.mark.type === n.type) || o.addMark(b.from, b.to, n.type.create({
              href: b.href
            }));
          });
        }
      }), !!o.steps.length)
        return o;
    }
  });
}
function p1(n) {
  return new me({
    key: new Me("handleClickLink"),
    props: {
      handleClick: (e, t, r) => {
        var i, s;
        if (r.button !== 0 || !e.editable)
          return !1;
        let o = r.target;
        const l = [];
        for (; o.nodeName !== "DIV"; )
          l.push(o), o = o.parentNode;
        if (!l.find((f) => f.nodeName === "A"))
          return !1;
        const a = Ef(e.state, n.type.name), c = r.target, u = (i = c == null ? void 0 : c.href) !== null && i !== void 0 ? i : a.href, d = (s = c == null ? void 0 : c.target) !== null && s !== void 0 ? s : a.target;
        return c && u ? (window.open(u, d), !0) : !1;
      }
    }
  });
}
function m1(n) {
  return new me({
    key: new Me("handlePasteLink"),
    props: {
      handlePaste: (e, t, r) => {
        const { state: i } = e, { selection: s } = i, { empty: o } = s;
        if (o)
          return !1;
        let l = "";
        r.content.forEach((c) => {
          l += c.textContent;
        });
        const a = Hf(l, { defaultProtocol: n.defaultProtocol }).find((c) => c.isLink && c.value === l);
        return !l || !a ? !1 : n.editor.commands.setMark(n.type, {
          href: a.href
        });
      }
    }
  });
}
function cn(n, e) {
  const t = [
    "http",
    "https",
    "ftp",
    "ftps",
    "mailto",
    "tel",
    "callto",
    "sms",
    "cid",
    "xmpp"
  ];
  return e && e.forEach((r) => {
    const i = typeof r == "string" ? r : r.scheme;
    i && t.push(i);
  }), !n || n.replace(d1, "").match(new RegExp(
    // eslint-disable-next-line no-useless-escape
    `^(?:(?:${t.join("|")}):|[^a-z]|[a-z0-9+.-]+(?:[^a-z+.-:]|$))`,
    "i"
  ));
}
const g1 = Ke.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((n) => {
      if (typeof n == "string") {
        eu(n);
        return;
      }
      eu(n.scheme, n.optionalSlashes);
    });
  },
  onDestroy() {
    l1();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      linkOnPaste: !0,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null
      },
      isAllowedUri: (n, e) => !!cn(n, e.protocols),
      validate: (n) => !!n,
      shouldAutoLink: (n) => !!n
    };
  },
  addAttributes() {
    return {
      href: {
        default: null,
        parseHTML(n) {
          return n.getAttribute("href");
        }
      },
      target: {
        default: this.options.HTMLAttributes.target
      },
      rel: {
        default: this.options.HTMLAttributes.rel
      },
      class: {
        default: this.options.HTMLAttributes.class
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "a[href]",
        getAttrs: (n) => {
          const e = n.getAttribute("href");
          return !e || !this.options.isAllowedUri(e, {
            defaultValidate: (t) => !!cn(t, this.options.protocols),
            protocols: this.options.protocols,
            defaultProtocol: this.options.defaultProtocol
          }) ? !1 : null;
        }
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return this.options.isAllowedUri(n.href, {
      defaultValidate: (e) => !!cn(e, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol
    }) ? ["a", J(this.options.HTMLAttributes, n), 0] : [
      "a",
      J(this.options.HTMLAttributes, { ...n, href: "" }),
      0
    ];
  },
  addCommands() {
    return {
      setLink: (n) => ({ chain: e }) => {
        const { href: t } = n;
        return this.options.isAllowedUri(t, {
          defaultValidate: (r) => !!cn(r, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? e().setMark(this.name, n).setMeta("preventAutolink", !0).run() : !1;
      },
      toggleLink: (n) => ({ chain: e }) => {
        const { href: t } = n;
        return this.options.isAllowedUri(t, {
          defaultValidate: (r) => !!cn(r, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? e().toggleMark(this.name, n, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run() : !1;
      },
      unsetLink: () => ({ chain: n }) => n().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
    };
  },
  addPasteRules() {
    return [
      Zt({
        find: (n) => {
          const e = [];
          if (n) {
            const { protocols: t, defaultProtocol: r } = this.options, i = Hf(n).filter((s) => s.isLink && this.options.isAllowedUri(s.value, {
              defaultValidate: (o) => !!cn(o, t),
              protocols: t,
              defaultProtocol: r
            }));
            i.length && i.forEach((s) => e.push({
              text: s.value,
              data: {
                href: s.href
              },
              index: s.start
            }));
          }
          return e;
        },
        type: this.type,
        getAttributes: (n) => {
          var e;
          return {
            href: (e = n.data) === null || e === void 0 ? void 0 : e.href
          };
        }
      })
    ];
  },
  addProseMirrorPlugins() {
    const n = [], { protocols: e, defaultProtocol: t } = this.options;
    return this.options.autolink && n.push(h1({
      type: this.type,
      defaultProtocol: this.options.defaultProtocol,
      validate: (r) => this.options.isAllowedUri(r, {
        defaultValidate: (i) => !!cn(i, e),
        protocols: e,
        defaultProtocol: t
      }),
      shouldAutoLink: this.options.shouldAutoLink
    })), this.options.openOnClick === !0 && n.push(p1({
      type: this.type
    })), this.options.linkOnPaste && n.push(m1({
      editor: this.editor,
      defaultProtocol: this.options.defaultProtocol,
      type: this.type
    })), n;
  }
}), y1 = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, b1 = Se.create({
  name: "image",
  addOptions() {
    return {
      inline: !1,
      allowBase64: !1,
      HTMLAttributes: {}
    };
  },
  inline() {
    return this.options.inline;
  },
  group() {
    return this.options.inline ? "inline" : "block";
  },
  draggable: !0,
  addAttributes() {
    return {
      src: {
        default: null
      },
      alt: {
        default: null
      },
      title: {
        default: null
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: this.options.allowBase64 ? "img[src]" : 'img[src]:not([src^="data:"])'
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["img", J(this.options.HTMLAttributes, n)];
  },
  addCommands() {
    return {
      setImage: (n) => ({ commands: e }) => e.insertContent({
        type: this.name,
        attrs: n
      })
    };
  },
  addInputRules() {
    return [
      Af({
        find: y1,
        type: this.type,
        getAttributes: (n) => {
          const [, , e, t, r] = n;
          return { src: t, alt: e, title: r };
        }
      })
    ];
  }
}), k1 = pe.create({
  name: "textAlign",
  addOptions() {
    return {
      types: [],
      alignments: ["left", "center", "right", "justify"],
      defaultAlignment: null
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          textAlign: {
            default: this.options.defaultAlignment,
            parseHTML: (n) => {
              const e = n.style.textAlign;
              return this.options.alignments.includes(e) ? e : this.options.defaultAlignment;
            },
            renderHTML: (n) => n.textAlign ? { style: `text-align: ${n.textAlign}` } : {}
          }
        }
      }
    ];
  },
  addCommands() {
    return {
      setTextAlign: (n) => ({ commands: e }) => this.options.alignments.includes(n) ? this.options.types.map((t) => e.updateAttributes(t, { textAlign: n })).every((t) => t) : !1,
      unsetTextAlign: () => ({ commands: n }) => this.options.types.map((e) => n.resetAttributes(e, "textAlign")).every((e) => e),
      toggleTextAlign: (n) => ({ editor: e, commands: t }) => this.options.alignments.includes(n) ? e.isActive({ textAlign: n }) ? t.unsetTextAlign() : t.setTextAlign(n) : !1
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-l": () => this.editor.commands.setTextAlign("left"),
      "Mod-Shift-e": () => this.editor.commands.setTextAlign("center"),
      "Mod-Shift-r": () => this.editor.commands.setTextAlign("right"),
      "Mod-Shift-j": () => this.editor.commands.setTextAlign("justify")
    };
  }
}), S1 = pe.create({
  name: "placeholder",
  addOptions() {
    return {
      emptyEditorClass: "is-editor-empty",
      emptyNodeClass: "is-empty",
      placeholder: "Write something …",
      showOnlyWhenEditable: !0,
      showOnlyCurrent: !0,
      includeChildren: !1
    };
  },
  addProseMirrorPlugins() {
    return [
      new me({
        key: new Me("placeholder"),
        props: {
          decorations: ({ doc: n, selection: e }) => {
            const t = this.editor.isEditable || !this.options.showOnlyWhenEditable, { anchor: r } = e, i = [];
            if (!t)
              return null;
            const s = this.editor.isEmpty;
            return n.descendants((o, l) => {
              const a = r >= l && r <= l + o.nodeSize, c = !o.isLeaf && Ls(o);
              if ((a || !this.options.showOnlyCurrent) && c) {
                const u = [this.options.emptyNodeClass];
                s && u.push(this.options.emptyEditorClass);
                const d = _e.node(l, l + o.nodeSize, {
                  class: u.join(" "),
                  "data-placeholder": typeof this.options.placeholder == "function" ? this.options.placeholder({
                    editor: this.editor,
                    node: o,
                    pos: l,
                    hasAnchor: a
                  }) : this.options.placeholder
                });
                i.push(d);
              }
              return this.options.includeChildren;
            }), ie.create(n, i);
          }
        }
      })
    ];
  }
});
let hl, pl;
if (typeof WeakMap < "u") {
  let n = /* @__PURE__ */ new WeakMap();
  hl = (e) => n.get(e), pl = (e, t) => (n.set(e, t), t);
} else {
  const n = [];
  let t = 0;
  hl = (r) => {
    for (let i = 0; i < n.length; i += 2) if (n[i] == r) return n[i + 1];
  }, pl = (r, i) => (t == 10 && (t = 0), n[t++] = r, n[t++] = i);
}
var ce = class {
  constructor(n, e, t, r) {
    this.width = n, this.height = e, this.map = t, this.problems = r;
  }
  findCell(n) {
    for (let e = 0; e < this.map.length; e++) {
      const t = this.map[e];
      if (t != n) continue;
      const r = e % this.width, i = e / this.width | 0;
      let s = r + 1, o = i + 1;
      for (let l = 1; s < this.width && this.map[e + l] == t; l++) s++;
      for (let l = 1; o < this.height && this.map[e + this.width * l] == t; l++) o++;
      return {
        left: r,
        top: i,
        right: s,
        bottom: o
      };
    }
    throw new RangeError(`No cell with offset ${n} found`);
  }
  colCount(n) {
    for (let e = 0; e < this.map.length; e++) if (this.map[e] == n) return e % this.width;
    throw new RangeError(`No cell with offset ${n} found`);
  }
  nextCell(n, e, t) {
    const { left: r, right: i, top: s, bottom: o } = this.findCell(n);
    return e == "horiz" ? (t < 0 ? r == 0 : i == this.width) ? null : this.map[s * this.width + (t < 0 ? r - 1 : i)] : (t < 0 ? s == 0 : o == this.height) ? null : this.map[r + this.width * (t < 0 ? s - 1 : o)];
  }
  rectBetween(n, e) {
    const { left: t, right: r, top: i, bottom: s } = this.findCell(n), { left: o, right: l, top: a, bottom: c } = this.findCell(e);
    return {
      left: Math.min(t, o),
      top: Math.min(i, a),
      right: Math.max(r, l),
      bottom: Math.max(s, c)
    };
  }
  cellsInRect(n) {
    const e = [], t = {};
    for (let r = n.top; r < n.bottom; r++) for (let i = n.left; i < n.right; i++) {
      const s = r * this.width + i, o = this.map[s];
      t[o] || (t[o] = !0, !(i == n.left && i && this.map[s - 1] == o || r == n.top && r && this.map[s - this.width] == o) && e.push(o));
    }
    return e;
  }
  positionAt(n, e, t) {
    for (let r = 0, i = 0; ; r++) {
      const s = i + t.child(r).nodeSize;
      if (r == n) {
        let o = e + n * this.width;
        const l = (n + 1) * this.width;
        for (; o < l && this.map[o] < i; ) o++;
        return o == l ? s - 1 : this.map[o];
      }
      i = s;
    }
  }
  static get(n) {
    return hl(n) || pl(n, w1(n));
  }
};
function w1(n) {
  if (n.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + n.type.name);
  const e = x1(n), t = n.childCount, r = [];
  let i = 0, s = null;
  const o = [];
  for (let c = 0, u = e * t; c < u; c++) r[c] = 0;
  for (let c = 0, u = 0; c < t; c++) {
    const d = n.child(c);
    u++;
    for (let m = 0; ; m++) {
      for (; i < r.length && r[i] != 0; ) i++;
      if (m == d.childCount) break;
      const g = d.child(m), { colspan: y, rowspan: b, colwidth: E } = g.attrs;
      for (let C = 0; C < b; C++) {
        if (C + c >= t) {
          (s || (s = [])).push({
            type: "overlong_rowspan",
            pos: u,
            n: b - C
          });
          break;
        }
        const L = i + C * e;
        for (let I = 0; I < y; I++) {
          r[L + I] == 0 ? r[L + I] = u : (s || (s = [])).push({
            type: "collision",
            row: c,
            pos: u,
            n: y - I
          });
          const V = E && E[I];
          if (V) {
            const K = (L + I) % e * 2, v = o[K];
            v == null || v != V && o[K + 1] == 1 ? (o[K] = V, o[K + 1] = 1) : v == V && o[K + 1]++;
          }
        }
      }
      i += y, u += g.nodeSize;
    }
    const f = (c + 1) * e;
    let h = 0;
    for (; i < f; ) r[i++] == 0 && h++;
    h && (s || (s = [])).push({
      type: "missing",
      row: c,
      n: h
    }), u++;
  }
  (e === 0 || t === 0) && (s || (s = [])).push({ type: "zero_sized" });
  const l = new ce(e, t, r, s);
  let a = !1;
  for (let c = 0; !a && c < o.length; c += 2) o[c] != null && o[c + 1] < t && (a = !0);
  return a && C1(l, o, n), l;
}
function x1(n) {
  let e = -1, t = !1;
  for (let r = 0; r < n.childCount; r++) {
    const i = n.child(r);
    let s = 0;
    if (t) for (let o = 0; o < r; o++) {
      const l = n.child(o);
      for (let a = 0; a < l.childCount; a++) {
        const c = l.child(a);
        o + c.attrs.rowspan > r && (s += c.attrs.colspan);
      }
    }
    for (let o = 0; o < i.childCount; o++) {
      const l = i.child(o);
      s += l.attrs.colspan, l.attrs.rowspan > 1 && (t = !0);
    }
    e == -1 ? e = s : e != s && (e = Math.max(e, s));
  }
  return e;
}
function C1(n, e, t) {
  n.problems || (n.problems = []);
  const r = {};
  for (let i = 0; i < n.map.length; i++) {
    const s = n.map[i];
    if (r[s]) continue;
    r[s] = !0;
    const o = t.nodeAt(s);
    if (!o) throw new RangeError(`No cell with offset ${s} found`);
    let l = null;
    const a = o.attrs;
    for (let c = 0; c < a.colspan; c++) {
      const u = e[(i + c) % n.width * 2];
      u != null && (!a.colwidth || a.colwidth[c] != u) && ((l || (l = T1(a)))[c] = u);
    }
    l && n.problems.unshift({
      type: "colwidth mismatch",
      pos: s,
      colwidth: l
    });
  }
}
function T1(n) {
  if (n.colwidth) return n.colwidth.slice();
  const e = [];
  for (let t = 0; t < n.colspan; t++) e.push(0);
  return e;
}
function ze(n) {
  let e = n.cached.tableNodeTypes;
  if (!e) {
    e = n.cached.tableNodeTypes = {};
    for (const t in n.nodes) {
      const r = n.nodes[t], i = r.spec.tableRole;
      i && (e[i] = r);
    }
  }
  return e;
}
const Vt = new Me("selectingCells");
function Cn(n) {
  for (let e = n.depth - 1; e > 0; e--) if (n.node(e).type.spec.tableRole == "row") return n.node(0).resolve(n.before(e + 1));
  return null;
}
function E1(n) {
  for (let e = n.depth; e > 0; e--) {
    const t = n.node(e).type.spec.tableRole;
    if (t === "cell" || t === "header_cell") return n.node(e);
  }
  return null;
}
function st(n) {
  const e = n.selection.$head;
  for (let t = e.depth; t > 0; t--) if (e.node(t).type.spec.tableRole == "row") return !0;
  return !1;
}
function Is(n) {
  const e = n.selection;
  if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell;
  if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor;
  const t = Cn(e.$head) || A1(e.$head);
  if (t) return t;
  throw new RangeError(`No cell found around position ${e.head}`);
}
function A1(n) {
  for (let e = n.nodeAfter, t = n.pos; e; e = e.firstChild, t++) {
    const r = e.type.spec.tableRole;
    if (r == "cell" || r == "header_cell") return n.doc.resolve(t);
  }
  for (let e = n.nodeBefore, t = n.pos; e; e = e.lastChild, t--) {
    const r = e.type.spec.tableRole;
    if (r == "cell" || r == "header_cell") return n.doc.resolve(t - e.nodeSize);
  }
}
function ml(n) {
  return n.parent.type.spec.tableRole == "row" && !!n.nodeAfter;
}
function M1(n) {
  return n.node(0).resolve(n.pos + n.nodeAfter.nodeSize);
}
function na(n, e) {
  return n.depth == e.depth && n.pos >= e.start(-1) && n.pos <= e.end(-1);
}
function $f(n, e, t) {
  const r = n.node(-1), i = ce.get(r), s = n.start(-1), o = i.nextCell(n.pos - s, e, t);
  return o == null ? null : n.node(0).resolve(s + o);
}
function Tn(n, e, t = 1) {
  const r = {
    ...n,
    colspan: n.colspan - t
  };
  return r.colwidth && (r.colwidth = r.colwidth.slice(), r.colwidth.splice(e, t), r.colwidth.some((i) => i > 0) || (r.colwidth = null)), r;
}
function Vf(n, e, t = 1) {
  const r = {
    ...n,
    colspan: n.colspan + t
  };
  if (r.colwidth) {
    r.colwidth = r.colwidth.slice();
    for (let i = 0; i < t; i++) r.colwidth.splice(e, 0, 0);
  }
  return r;
}
function v1(n, e, t) {
  const r = ze(e.type.schema).header_cell;
  for (let i = 0; i < n.height; i++) if (e.nodeAt(n.map[t + i * n.width]).type != r) return !1;
  return !0;
}
var Q = class vt extends H {
  constructor(e, t = e) {
    const r = e.node(-1), i = ce.get(r), s = e.start(-1), o = i.rectBetween(e.pos - s, t.pos - s), l = e.node(0), a = i.cellsInRect(o).filter((u) => u != t.pos - s);
    a.unshift(t.pos - s);
    const c = a.map((u) => {
      const d = r.nodeAt(u);
      if (!d) throw new RangeError(`No cell with offset ${u} found`);
      const f = s + u + 1;
      return new fd(l.resolve(f), l.resolve(f + d.content.size));
    });
    super(c[0].$from, c[0].$to, c), this.$anchorCell = e, this.$headCell = t;
  }
  map(e, t) {
    const r = e.resolve(t.map(this.$anchorCell.pos)), i = e.resolve(t.map(this.$headCell.pos));
    if (ml(r) && ml(i) && na(r, i)) {
      const s = this.$anchorCell.node(-1) != r.node(-1);
      return s && this.isRowSelection() ? vt.rowSelection(r, i) : s && this.isColSelection() ? vt.colSelection(r, i) : new vt(r, i);
    }
    return P.between(r, i);
  }
  content() {
    const e = this.$anchorCell.node(-1), t = ce.get(e), r = this.$anchorCell.start(-1), i = t.rectBetween(this.$anchorCell.pos - r, this.$headCell.pos - r), s = {}, o = [];
    for (let a = i.top; a < i.bottom; a++) {
      const c = [];
      for (let u = a * t.width + i.left, d = i.left; d < i.right; d++, u++) {
        const f = t.map[u];
        if (s[f]) continue;
        s[f] = !0;
        const h = t.findCell(f);
        let m = e.nodeAt(f);
        if (!m) throw new RangeError(`No cell with offset ${f} found`);
        const g = i.left - h.left, y = h.right - i.right;
        if (g > 0 || y > 0) {
          let b = m.attrs;
          if (g > 0 && (b = Tn(b, 0, g)), y > 0 && (b = Tn(b, b.colspan - y, y)), h.left < i.left) {
            if (m = m.type.createAndFill(b), !m) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(b)}`);
          } else m = m.type.create(b, m.content);
        }
        if (h.top < i.top || h.bottom > i.bottom) {
          const b = {
            ...m.attrs,
            rowspan: Math.min(h.bottom, i.bottom) - Math.max(h.top, i.top)
          };
          h.top < i.top ? m = m.type.createAndFill(b) : m = m.type.create(b, m.content);
        }
        c.push(m);
      }
      o.push(e.child(a).copy(x.from(c)));
    }
    const l = this.isColSelection() && this.isRowSelection() ? e : o;
    return new O(x.from(l), 1, 1);
  }
  replace(e, t = O.empty) {
    const r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      const { $from: l, $to: a } = i[o], c = e.mapping.slice(r);
      e.replace(c.map(l.pos), c.map(a.pos), o ? O.empty : t);
    }
    const s = H.findFrom(e.doc.resolve(e.mapping.slice(r).map(this.to)), -1);
    s && e.setSelection(s);
  }
  replaceWith(e, t) {
    this.replace(e, new O(x.from(t), 0, 0));
  }
  forEachCell(e) {
    const t = this.$anchorCell.node(-1), r = ce.get(t), i = this.$anchorCell.start(-1), s = r.cellsInRect(r.rectBetween(this.$anchorCell.pos - i, this.$headCell.pos - i));
    for (let o = 0; o < s.length; o++) e(t.nodeAt(s[o]), i + s[o]);
  }
  isColSelection() {
    const e = this.$anchorCell.index(-1), t = this.$headCell.index(-1);
    if (Math.min(e, t) > 0) return !1;
    const r = e + this.$anchorCell.nodeAfter.attrs.rowspan, i = t + this.$headCell.nodeAfter.attrs.rowspan;
    return Math.max(r, i) == this.$headCell.node(-1).childCount;
  }
  static colSelection(e, t = e) {
    const r = e.node(-1), i = ce.get(r), s = e.start(-1), o = i.findCell(e.pos - s), l = i.findCell(t.pos - s), a = e.node(0);
    return o.top <= l.top ? (o.top > 0 && (e = a.resolve(s + i.map[o.left])), l.bottom < i.height && (t = a.resolve(s + i.map[i.width * (i.height - 1) + l.right - 1]))) : (l.top > 0 && (t = a.resolve(s + i.map[l.left])), o.bottom < i.height && (e = a.resolve(s + i.map[i.width * (i.height - 1) + o.right - 1]))), new vt(e, t);
  }
  isRowSelection() {
    const e = this.$anchorCell.node(-1), t = ce.get(e), r = this.$anchorCell.start(-1), i = t.colCount(this.$anchorCell.pos - r), s = t.colCount(this.$headCell.pos - r);
    if (Math.min(i, s) > 0) return !1;
    const o = i + this.$anchorCell.nodeAfter.attrs.colspan, l = s + this.$headCell.nodeAfter.attrs.colspan;
    return Math.max(o, l) == t.width;
  }
  eq(e) {
    return e instanceof vt && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos;
  }
  static rowSelection(e, t = e) {
    const r = e.node(-1), i = ce.get(r), s = e.start(-1), o = i.findCell(e.pos - s), l = i.findCell(t.pos - s), a = e.node(0);
    return o.left <= l.left ? (o.left > 0 && (e = a.resolve(s + i.map[o.top * i.width])), l.right < i.width && (t = a.resolve(s + i.map[i.width * (l.top + 1) - 1]))) : (l.left > 0 && (t = a.resolve(s + i.map[l.top * i.width])), o.right < i.width && (e = a.resolve(s + i.map[i.width * (o.top + 1) - 1]))), new vt(e, t);
  }
  toJSON() {
    return {
      type: "cell",
      anchor: this.$anchorCell.pos,
      head: this.$headCell.pos
    };
  }
  static fromJSON(e, t) {
    return new vt(e.resolve(t.anchor), e.resolve(t.head));
  }
  static create(e, t, r = t) {
    return new vt(e.resolve(t), e.resolve(r));
  }
  getBookmark() {
    return new O1(this.$anchorCell.pos, this.$headCell.pos);
  }
};
Q.prototype.visible = !1;
H.jsonID("cell", Q);
var O1 = class Wf {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Wf(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    const t = e.resolve(this.anchor), r = e.resolve(this.head);
    return t.parent.type.spec.tableRole == "row" && r.parent.type.spec.tableRole == "row" && t.index() < t.parent.childCount && r.index() < r.parent.childCount && na(t, r) ? new Q(t, r) : H.near(r, 1);
  }
};
function N1(n) {
  if (!(n.selection instanceof Q)) return null;
  const e = [];
  return n.selection.forEachCell((t, r) => {
    e.push(_e.node(r, r + t.nodeSize, { class: "selectedCell" }));
  }), ie.create(n.doc, e);
}
function R1({ $from: n, $to: e }) {
  if (n.pos == e.pos || n.pos < e.pos - 6) return !1;
  let t = n.pos, r = e.pos, i = n.depth;
  for (; i >= 0 && !(n.after(i + 1) < n.end(i)); i--, t++) ;
  for (let s = e.depth; s >= 0 && !(e.before(s + 1) > e.start(s)); s--, r--) ;
  return t == r && /row|table/.test(n.node(i).type.spec.tableRole);
}
function L1({ $from: n, $to: e }) {
  let t, r;
  for (let i = n.depth; i > 0; i--) {
    const s = n.node(i);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      t = s;
      break;
    }
  }
  for (let i = e.depth; i > 0; i--) {
    const s = e.node(i);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      r = s;
      break;
    }
  }
  return t !== r && e.parentOffset === 0;
}
function D1(n, e, t) {
  const r = (e || n).selection, i = (e || n).doc;
  let s, o;
  if (r instanceof D && (o = r.node.type.spec.tableRole)) {
    if (o == "cell" || o == "header_cell") s = Q.create(i, r.from);
    else if (o == "row") {
      const l = i.resolve(r.from + 1);
      s = Q.rowSelection(l, l);
    } else if (!t) {
      const l = ce.get(r.node), a = r.from + 1, c = a + l.map[l.width * l.height - 1];
      s = Q.create(i, a + 1, c);
    }
  } else r instanceof P && R1(r) ? s = P.create(i, r.from) : r instanceof P && L1(r) && (s = P.create(i, r.$from.start(), r.$from.end()));
  return s && (e || (e = n.tr)).setSelection(s), e;
}
const I1 = new Me("fix-tables");
function Uf(n, e, t, r) {
  const i = n.childCount, s = e.childCount;
  e: for (let o = 0, l = 0; o < s; o++) {
    const a = e.child(o);
    for (let c = l, u = Math.min(i, o + 3); c < u; c++) if (n.child(c) == a) {
      l = c + 1, t += a.nodeSize;
      continue e;
    }
    r(a, t), l < i && n.child(l).sameMarkup(a) ? Uf(n.child(l), a, t + 1, r) : a.nodesBetween(0, a.content.size, r, t + 1), t += a.nodeSize;
  }
}
function jf(n, e) {
  let t;
  const r = (i, s) => {
    i.type.spec.tableRole == "table" && (t = P1(n, i, s, t));
  };
  return e ? e.doc != n.doc && Uf(e.doc, n.doc, 0, r) : n.doc.descendants(r), t;
}
function P1(n, e, t, r) {
  const i = ce.get(e);
  if (!i.problems) return r;
  r || (r = n.tr);
  const s = [];
  for (let a = 0; a < i.height; a++) s.push(0);
  for (let a = 0; a < i.problems.length; a++) {
    const c = i.problems[a];
    if (c.type == "collision") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      const d = u.attrs;
      for (let f = 0; f < d.rowspan; f++) s[c.row + f] += c.n;
      r.setNodeMarkup(r.mapping.map(t + 1 + c.pos), null, Tn(d, d.colspan - c.n, c.n));
    } else if (c.type == "missing") s[c.row] += c.n;
    else if (c.type == "overlong_rowspan") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      r.setNodeMarkup(r.mapping.map(t + 1 + c.pos), null, {
        ...u.attrs,
        rowspan: u.attrs.rowspan - c.n
      });
    } else if (c.type == "colwidth mismatch") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      r.setNodeMarkup(r.mapping.map(t + 1 + c.pos), null, {
        ...u.attrs,
        colwidth: c.colwidth
      });
    } else if (c.type == "zero_sized") {
      const u = r.mapping.map(t);
      r.delete(u, u + e.nodeSize);
    }
  }
  let o, l;
  for (let a = 0; a < s.length; a++) s[a] && (o == null && (o = a), l = a);
  for (let a = 0, c = t + 1; a < i.height; a++) {
    const u = e.child(a), d = c + u.nodeSize, f = s[a];
    if (f > 0) {
      let h = "cell";
      u.firstChild && (h = u.firstChild.type.spec.tableRole);
      const m = [];
      for (let y = 0; y < f; y++) {
        const b = ze(n.schema)[h].createAndFill();
        b && m.push(b);
      }
      const g = (a == 0 || o == a - 1) && l == a ? c + 1 : d - 1;
      r.insert(r.mapping.map(g), m);
    }
    c = d;
  }
  return r.setMeta(I1, { fixTables: !0 });
}
function kt(n) {
  const e = n.selection, t = Is(n), r = t.node(-1), i = t.start(-1), s = ce.get(r);
  return {
    ...e instanceof Q ? s.rectBetween(e.$anchorCell.pos - i, e.$headCell.pos - i) : s.findCell(t.pos - i),
    tableStart: i,
    map: s,
    table: r
  };
}
function Kf(n, { map: e, tableStart: t, table: r }, i) {
  let s = i > 0 ? -1 : 0;
  v1(e, r, i + s) && (s = i == 0 || i == e.width ? null : 0);
  for (let o = 0; o < e.height; o++) {
    const l = o * e.width + i;
    if (i > 0 && i < e.width && e.map[l - 1] == e.map[l]) {
      const a = e.map[l], c = r.nodeAt(a);
      n.setNodeMarkup(n.mapping.map(t + a), null, Vf(c.attrs, i - e.colCount(a))), o += c.attrs.rowspan - 1;
    } else {
      const a = s == null ? ze(r.type.schema).cell : r.nodeAt(e.map[l + s]).type, c = e.positionAt(o, i, r);
      n.insert(n.mapping.map(t + c), a.createAndFill());
    }
  }
  return n;
}
function B1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n);
    e(Kf(n.tr, t, t.left));
  }
  return !0;
}
function _1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n);
    e(Kf(n.tr, t, t.right));
  }
  return !0;
}
function z1(n, { map: e, table: t, tableStart: r }, i) {
  const s = n.mapping.maps.length;
  for (let o = 0; o < e.height; ) {
    const l = o * e.width + i, a = e.map[l], c = t.nodeAt(a), u = c.attrs;
    if (i > 0 && e.map[l - 1] == a || i < e.width - 1 && e.map[l + 1] == a) n.setNodeMarkup(n.mapping.slice(s).map(r + a), null, Tn(u, i - e.colCount(a)));
    else {
      const d = n.mapping.slice(s).map(r + a);
      n.delete(d, d + c.nodeSize);
    }
    o += u.rowspan;
  }
}
function F1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n), r = n.tr;
    if (t.left == 0 && t.right == t.map.width) return !1;
    for (let i = t.right - 1; z1(r, t, i), i != t.left; i--) {
      const s = t.tableStart ? r.doc.nodeAt(t.tableStart - 1) : r.doc;
      if (!s) throw new RangeError("No table found");
      t.table = s, t.map = ce.get(s);
    }
    e(r);
  }
  return !0;
}
function H1(n, e, t) {
  var r;
  const i = ze(e.type.schema).header_cell;
  for (let s = 0; s < n.width; s++) if (((r = e.nodeAt(n.map[s + t * n.width])) === null || r === void 0 ? void 0 : r.type) != i) return !1;
  return !0;
}
function qf(n, { map: e, tableStart: t, table: r }, i) {
  let s = t;
  for (let c = 0; c < i; c++) s += r.child(c).nodeSize;
  const o = [];
  let l = i > 0 ? -1 : 0;
  H1(e, r, i + l) && (l = i == 0 || i == e.height ? null : 0);
  for (let c = 0, u = e.width * i; c < e.width; c++, u++) if (i > 0 && i < e.height && e.map[u] == e.map[u - e.width]) {
    const d = e.map[u], f = r.nodeAt(d).attrs;
    n.setNodeMarkup(t + d, null, {
      ...f,
      rowspan: f.rowspan + 1
    }), c += f.colspan - 1;
  } else {
    var a;
    const d = l == null ? ze(r.type.schema).cell : (a = r.nodeAt(e.map[u + l * e.width])) === null || a === void 0 ? void 0 : a.type, f = d == null ? void 0 : d.createAndFill();
    f && o.push(f);
  }
  return n.insert(s, ze(r.type.schema).row.create(null, o)), n;
}
function $1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n);
    e(qf(n.tr, t, t.top));
  }
  return !0;
}
function V1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n);
    e(qf(n.tr, t, t.bottom));
  }
  return !0;
}
function W1(n, { map: e, table: t, tableStart: r }, i) {
  let s = 0;
  for (let c = 0; c < i; c++) s += t.child(c).nodeSize;
  const o = s + t.child(i).nodeSize, l = n.mapping.maps.length;
  n.delete(s + r, o + r);
  const a = /* @__PURE__ */ new Set();
  for (let c = 0, u = i * e.width; c < e.width; c++, u++) {
    const d = e.map[u];
    if (!a.has(d)) {
      if (a.add(d), i > 0 && d == e.map[u - e.width]) {
        const f = t.nodeAt(d).attrs;
        n.setNodeMarkup(n.mapping.slice(l).map(d + r), null, {
          ...f,
          rowspan: f.rowspan - 1
        }), c += f.colspan - 1;
      } else if (i < e.height && d == e.map[u + e.width]) {
        const f = t.nodeAt(d), h = f.attrs, m = f.type.create({
          ...h,
          rowspan: f.attrs.rowspan - 1
        }, f.content), g = e.positionAt(i + 1, c, t);
        n.insert(n.mapping.slice(l).map(r + g), m), c += h.colspan - 1;
      }
    }
  }
}
function U1(n, e) {
  if (!st(n)) return !1;
  if (e) {
    const t = kt(n), r = n.tr;
    if (t.top == 0 && t.bottom == t.map.height) return !1;
    for (let i = t.bottom - 1; W1(r, t, i), i != t.top; i--) {
      const s = t.tableStart ? r.doc.nodeAt(t.tableStart - 1) : r.doc;
      if (!s) throw new RangeError("No table found");
      t.table = s, t.map = ce.get(t.table);
    }
    e(r);
  }
  return !0;
}
function tu(n) {
  const e = n.content;
  return e.childCount == 1 && e.child(0).isTextblock && e.child(0).childCount == 0;
}
function j1({ width: n, height: e, map: t }, r) {
  let i = r.top * n + r.left, s = i, o = (r.bottom - 1) * n + r.left, l = i + (r.right - r.left - 1);
  for (let a = r.top; a < r.bottom; a++) {
    if (r.left > 0 && t[s] == t[s - 1] || r.right < n && t[l] == t[l + 1]) return !0;
    s += n, l += n;
  }
  for (let a = r.left; a < r.right; a++) {
    if (r.top > 0 && t[i] == t[i - n] || r.bottom < e && t[o] == t[o + n]) return !0;
    i++, o++;
  }
  return !1;
}
function nu(n, e) {
  const t = n.selection;
  if (!(t instanceof Q) || t.$anchorCell.pos == t.$headCell.pos) return !1;
  const r = kt(n), { map: i } = r;
  if (j1(i, r)) return !1;
  if (e) {
    const s = n.tr, o = {};
    let l = x.empty, a, c;
    for (let u = r.top; u < r.bottom; u++) for (let d = r.left; d < r.right; d++) {
      const f = i.map[u * i.width + d], h = r.table.nodeAt(f);
      if (!(o[f] || !h))
        if (o[f] = !0, a == null)
          a = f, c = h;
        else {
          tu(h) || (l = l.append(h.content));
          const m = s.mapping.map(f + r.tableStart);
          s.delete(m, m + h.nodeSize);
        }
    }
    if (a == null || c == null) return !0;
    if (s.setNodeMarkup(a + r.tableStart, null, {
      ...Vf(c.attrs, c.attrs.colspan, r.right - r.left - c.attrs.colspan),
      rowspan: r.bottom - r.top
    }), l.size > 0) {
      const u = a + 1 + c.content.size, d = tu(c) ? a + 1 : u;
      s.replaceWith(d + r.tableStart, u + r.tableStart, l);
    }
    s.setSelection(new Q(s.doc.resolve(a + r.tableStart))), e(s);
  }
  return !0;
}
function ru(n, e) {
  const t = ze(n.schema);
  return K1(({ node: r }) => t[r.type.spec.tableRole])(n, e);
}
function K1(n) {
  return (e, t) => {
    const r = e.selection;
    let i, s;
    if (r instanceof Q) {
      if (r.$anchorCell.pos != r.$headCell.pos) return !1;
      i = r.$anchorCell.nodeAfter, s = r.$anchorCell.pos;
    } else {
      var o;
      if (i = E1(r.$from), !i) return !1;
      s = (o = Cn(r.$from)) === null || o === void 0 ? void 0 : o.pos;
    }
    if (i == null || s == null || i.attrs.colspan == 1 && i.attrs.rowspan == 1) return !1;
    if (t) {
      let l = i.attrs;
      const a = [], c = l.colwidth;
      l.rowspan > 1 && (l = {
        ...l,
        rowspan: 1
      }), l.colspan > 1 && (l = {
        ...l,
        colspan: 1
      });
      const u = kt(e), d = e.tr;
      for (let h = 0; h < u.right - u.left; h++) a.push(c ? {
        ...l,
        colwidth: c && c[h] ? [c[h]] : null
      } : l);
      let f;
      for (let h = u.top; h < u.bottom; h++) {
        let m = u.map.positionAt(h, u.left, u.table);
        h == u.top && (m += i.nodeSize);
        for (let g = u.left, y = 0; g < u.right; g++, y++)
          g == u.left && h == u.top || d.insert(f = d.mapping.map(m + u.tableStart, 1), n({
            node: i,
            row: h,
            col: g
          }).createAndFill(a[y]));
      }
      d.setNodeMarkup(s, n({
        node: i,
        row: u.top,
        col: u.left
      }), a[0]), r instanceof Q && d.setSelection(new Q(d.doc.resolve(r.$anchorCell.pos), f ? d.doc.resolve(f) : void 0)), t(d);
    }
    return !0;
  };
}
function q1(n, e) {
  return function(t, r) {
    if (!st(t)) return !1;
    const i = Is(t);
    if (i.nodeAfter.attrs[n] === e) return !1;
    if (r) {
      const s = t.tr;
      t.selection instanceof Q ? t.selection.forEachCell((o, l) => {
        o.attrs[n] !== e && s.setNodeMarkup(l, null, {
          ...o.attrs,
          [n]: e
        });
      }) : s.setNodeMarkup(i.pos, null, {
        ...i.nodeAfter.attrs,
        [n]: e
      }), r(s);
    }
    return !0;
  };
}
function G1(n) {
  return function(e, t) {
    if (!st(e)) return !1;
    if (t) {
      const r = ze(e.schema), i = kt(e), s = e.tr, o = i.map.cellsInRect(n == "column" ? {
        left: i.left,
        top: 0,
        right: i.right,
        bottom: i.map.height
      } : n == "row" ? {
        left: 0,
        top: i.top,
        right: i.map.width,
        bottom: i.bottom
      } : i), l = o.map((a) => i.table.nodeAt(a));
      for (let a = 0; a < o.length; a++) l[a].type == r.header_cell && s.setNodeMarkup(i.tableStart + o[a], r.cell, l[a].attrs);
      if (s.steps.length === 0) for (let a = 0; a < o.length; a++) s.setNodeMarkup(i.tableStart + o[a], r.header_cell, l[a].attrs);
      t(s);
    }
    return !0;
  };
}
function iu(n, e, t) {
  const r = e.map.cellsInRect({
    left: 0,
    top: 0,
    right: n == "row" ? e.map.width : 1,
    bottom: n == "column" ? e.map.height : 1
  });
  for (let i = 0; i < r.length; i++) {
    const s = e.table.nodeAt(r[i]);
    if (s && s.type !== t.header_cell) return !1;
  }
  return !0;
}
function Wr(n, e) {
  return e = e || { useDeprecatedLogic: !1 }, e.useDeprecatedLogic ? G1(n) : function(t, r) {
    if (!st(t)) return !1;
    if (r) {
      const i = ze(t.schema), s = kt(t), o = t.tr, l = iu("row", s, i), a = iu("column", s, i), c = (n === "column" ? l : n === "row" && a) ? 1 : 0, u = n == "column" ? {
        left: 0,
        top: c,
        right: 1,
        bottom: s.map.height
      } : n == "row" ? {
        left: c,
        top: 0,
        right: s.map.width,
        bottom: 1
      } : s, d = n == "column" ? a ? i.cell : i.header_cell : n == "row" ? l ? i.cell : i.header_cell : i.cell;
      s.map.cellsInRect(u).forEach((f) => {
        const h = f + s.tableStart, m = o.doc.nodeAt(h);
        m && o.setNodeMarkup(h, d, m.attrs);
      }), r(o);
    }
    return !0;
  };
}
Wr("row", { useDeprecatedLogic: !0 });
Wr("column", { useDeprecatedLogic: !0 });
const J1 = Wr("cell", { useDeprecatedLogic: !0 });
function Y1(n, e) {
  if (e < 0) {
    const t = n.nodeBefore;
    if (t) return n.pos - t.nodeSize;
    for (let r = n.index(-1) - 1, i = n.before(); r >= 0; r--) {
      const s = n.node(-1).child(r), o = s.lastChild;
      if (o) return i - 1 - o.nodeSize;
      i -= s.nodeSize;
    }
  } else {
    if (n.index() < n.parent.childCount - 1) return n.pos + n.nodeAfter.nodeSize;
    const t = n.node(-1);
    for (let r = n.indexAfter(-1), i = n.after(); r < t.childCount; r++) {
      const s = t.child(r);
      if (s.childCount) return i + 1;
      i += s.nodeSize;
    }
  }
  return null;
}
function su(n) {
  return function(e, t) {
    if (!st(e)) return !1;
    const r = Y1(Is(e), n);
    if (r == null) return !1;
    if (t) {
      const i = e.doc.resolve(r);
      t(e.tr.setSelection(P.between(i, M1(i))).scrollIntoView());
    }
    return !0;
  };
}
function X1(n, e) {
  const t = n.selection.$anchor;
  for (let r = t.depth; r > 0; r--) if (t.node(r).type.spec.tableRole == "table")
    return e && e(n.tr.delete(t.before(r), t.after(r)).scrollIntoView()), !0;
  return !1;
}
function bi(n, e) {
  const t = n.selection;
  if (!(t instanceof Q)) return !1;
  if (e) {
    const r = n.tr, i = ze(n.schema).cell.createAndFill().content;
    t.forEachCell((s, o) => {
      s.content.eq(i) || r.replace(r.mapping.map(o + 1), r.mapping.map(o + s.nodeSize - 1), new O(i, 0, 0));
    }), r.docChanged && e(r);
  }
  return !0;
}
function Q1(n) {
  if (n.size === 0) return null;
  let { content: e, openStart: t, openEnd: r } = n;
  for (; e.childCount == 1 && (t > 0 && r > 0 || e.child(0).type.spec.tableRole == "table"); )
    t--, r--, e = e.child(0).content;
  const i = e.child(0), s = i.type.spec.tableRole, o = i.type.schema, l = [];
  if (s == "row") for (let a = 0; a < e.childCount; a++) {
    let c = e.child(a).content;
    const u = a ? 0 : Math.max(0, t - 1), d = a < e.childCount - 1 ? 0 : Math.max(0, r - 1);
    (u || d) && (c = gl(ze(o).row, new O(c, u, d)).content), l.push(c);
  }
  else if (s == "cell" || s == "header_cell") l.push(t || r ? gl(ze(o).row, new O(e, t, r)).content : e);
  else return null;
  return Z1(o, l);
}
function Z1(n, e) {
  const t = [];
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    for (let o = s.childCount - 1; o >= 0; o--) {
      const { rowspan: l, colspan: a } = s.child(o).attrs;
      for (let c = i; c < i + l; c++) t[c] = (t[c] || 0) + a;
    }
  }
  let r = 0;
  for (let i = 0; i < t.length; i++) r = Math.max(r, t[i]);
  for (let i = 0; i < t.length; i++)
    if (i >= e.length && e.push(x.empty), t[i] < r) {
      const s = ze(n).cell.createAndFill(), o = [];
      for (let l = t[i]; l < r; l++) o.push(s);
      e[i] = e[i].append(x.from(o));
    }
  return {
    height: e.length,
    width: r,
    rows: e
  };
}
function gl(n, e) {
  const t = n.createAndFill();
  return new Cl(t).replace(0, t.content.size, e).doc;
}
function ek({ width: n, height: e, rows: t }, r, i) {
  if (n != r) {
    const s = [], o = [];
    for (let l = 0; l < t.length; l++) {
      const a = t[l], c = [];
      for (let u = s[l] || 0, d = 0; u < r; d++) {
        let f = a.child(d % a.childCount);
        u + f.attrs.colspan > r && (f = f.type.createChecked(Tn(f.attrs, f.attrs.colspan, u + f.attrs.colspan - r), f.content)), c.push(f), u += f.attrs.colspan;
        for (let h = 1; h < f.attrs.rowspan; h++) s[l + h] = (s[l + h] || 0) + f.attrs.colspan;
      }
      o.push(x.from(c));
    }
    t = o, n = r;
  }
  if (e != i) {
    const s = [];
    for (let o = 0, l = 0; o < i; o++, l++) {
      const a = [], c = t[l % e];
      for (let u = 0; u < c.childCount; u++) {
        let d = c.child(u);
        o + d.attrs.rowspan > i && (d = d.type.create({
          ...d.attrs,
          rowspan: Math.max(1, i - d.attrs.rowspan)
        }, d.content)), a.push(d);
      }
      s.push(x.from(a));
    }
    t = s, e = i;
  }
  return {
    width: n,
    height: e,
    rows: t
  };
}
function tk(n, e, t, r, i, s, o) {
  const l = n.doc.type.schema, a = ze(l);
  let c, u;
  if (i > e.width) for (let d = 0, f = 0; d < e.height; d++) {
    const h = t.child(d);
    f += h.nodeSize;
    const m = [];
    let g;
    h.lastChild == null || h.lastChild.type == a.cell ? g = c || (c = a.cell.createAndFill()) : g = u || (u = a.header_cell.createAndFill());
    for (let y = e.width; y < i; y++) m.push(g);
    n.insert(n.mapping.slice(o).map(f - 1 + r), m);
  }
  if (s > e.height) {
    const d = [];
    for (let m = 0, g = (e.height - 1) * e.width; m < Math.max(e.width, i); m++) {
      const y = m >= e.width ? !1 : t.nodeAt(e.map[g + m]).type == a.header_cell;
      d.push(y ? u || (u = a.header_cell.createAndFill()) : c || (c = a.cell.createAndFill()));
    }
    const f = a.row.create(null, x.from(d)), h = [];
    for (let m = e.height; m < s; m++) h.push(f);
    n.insert(n.mapping.slice(o).map(r + t.nodeSize - 2), h);
  }
  return !!(c || u);
}
function ou(n, e, t, r, i, s, o, l) {
  if (o == 0 || o == e.height) return !1;
  let a = !1;
  for (let c = i; c < s; c++) {
    const u = o * e.width + c, d = e.map[u];
    if (e.map[u - e.width] == d) {
      a = !0;
      const f = t.nodeAt(d), { top: h, left: m } = e.findCell(d);
      n.setNodeMarkup(n.mapping.slice(l).map(d + r), null, {
        ...f.attrs,
        rowspan: o - h
      }), n.insert(n.mapping.slice(l).map(e.positionAt(o, m, t)), f.type.createAndFill({
        ...f.attrs,
        rowspan: h + f.attrs.rowspan - o
      })), c += f.attrs.colspan - 1;
    }
  }
  return a;
}
function lu(n, e, t, r, i, s, o, l) {
  if (o == 0 || o == e.width) return !1;
  let a = !1;
  for (let c = i; c < s; c++) {
    const u = c * e.width + o, d = e.map[u];
    if (e.map[u - 1] == d) {
      a = !0;
      const f = t.nodeAt(d), h = e.colCount(d), m = n.mapping.slice(l).map(d + r);
      n.setNodeMarkup(m, null, Tn(f.attrs, o - h, f.attrs.colspan - (o - h))), n.insert(m + f.nodeSize, f.type.createAndFill(Tn(f.attrs, 0, o - h))), c += f.attrs.rowspan - 1;
    }
  }
  return a;
}
function au(n, e, t, r, i) {
  let s = t ? n.doc.nodeAt(t - 1) : n.doc;
  if (!s) throw new Error("No table found");
  let o = ce.get(s);
  const { top: l, left: a } = r, c = a + i.width, u = l + i.height, d = n.tr;
  let f = 0;
  function h() {
    if (s = t ? d.doc.nodeAt(t - 1) : d.doc, !s) throw new Error("No table found");
    o = ce.get(s), f = d.mapping.maps.length;
  }
  tk(d, o, s, t, c, u, f) && h(), ou(d, o, s, t, a, c, l, f) && h(), ou(d, o, s, t, a, c, u, f) && h(), lu(d, o, s, t, l, u, a, f) && h(), lu(d, o, s, t, l, u, c, f) && h();
  for (let m = l; m < u; m++) {
    const g = o.positionAt(m, a, s), y = o.positionAt(m, c, s);
    d.replace(d.mapping.slice(f).map(g + t), d.mapping.slice(f).map(y + t), new O(i.rows[m - l], 0, 0));
  }
  h(), d.setSelection(new Q(d.doc.resolve(t + o.positionAt(l, a, s)), d.doc.resolve(t + o.positionAt(u - 1, c - 1, s)))), e(d);
}
const nk = Pl({
  ArrowLeft: ki("horiz", -1),
  ArrowRight: ki("horiz", 1),
  ArrowUp: ki("vert", -1),
  ArrowDown: ki("vert", 1),
  "Shift-ArrowLeft": Si("horiz", -1),
  "Shift-ArrowRight": Si("horiz", 1),
  "Shift-ArrowUp": Si("vert", -1),
  "Shift-ArrowDown": Si("vert", 1),
  Backspace: bi,
  "Mod-Backspace": bi,
  Delete: bi,
  "Mod-Delete": bi
});
function Oi(n, e, t) {
  return t.eq(n.selection) ? !1 : (e && e(n.tr.setSelection(t).scrollIntoView()), !0);
}
function ki(n, e) {
  return (t, r, i) => {
    if (!i) return !1;
    const s = t.selection;
    if (s instanceof Q) return Oi(t, r, H.near(s.$headCell, e));
    if (n != "horiz" && !s.empty) return !1;
    const o = Gf(i, n, e);
    if (o == null) return !1;
    if (n == "horiz") return Oi(t, r, H.near(t.doc.resolve(s.head + e), e));
    {
      const l = t.doc.resolve(o), a = $f(l, n, e);
      let c;
      return a ? c = H.near(a, 1) : e < 0 ? c = H.near(t.doc.resolve(l.before(-1)), -1) : c = H.near(t.doc.resolve(l.after(-1)), 1), Oi(t, r, c);
    }
  };
}
function Si(n, e) {
  return (t, r, i) => {
    if (!i) return !1;
    const s = t.selection;
    let o;
    if (s instanceof Q) o = s;
    else {
      const a = Gf(i, n, e);
      if (a == null) return !1;
      o = new Q(t.doc.resolve(a));
    }
    const l = $f(o.$headCell, n, e);
    return l ? Oi(t, r, new Q(o.$anchorCell, l)) : !1;
  };
}
function rk(n, e) {
  const t = n.state.doc, r = Cn(t.resolve(e));
  return r ? (n.dispatch(n.state.tr.setSelection(new Q(r))), !0) : !1;
}
function ik(n, e, t) {
  if (!st(n.state)) return !1;
  let r = Q1(t);
  const i = n.state.selection;
  if (i instanceof Q) {
    r || (r = {
      width: 1,
      height: 1,
      rows: [x.from(gl(ze(n.state.schema).cell, t))]
    });
    const s = i.$anchorCell.node(-1), o = i.$anchorCell.start(-1), l = ce.get(s).rectBetween(i.$anchorCell.pos - o, i.$headCell.pos - o);
    return r = ek(r, l.right - l.left, l.bottom - l.top), au(n.state, n.dispatch, o, l, r), !0;
  } else if (r) {
    const s = Is(n.state), o = s.start(-1);
    return au(n.state, n.dispatch, o, ce.get(s.node(-1)).findCell(s.pos - o), r), !0;
  } else return !1;
}
function sk(n, e) {
  var t;
  if (e.button != 0 || e.ctrlKey || e.metaKey) return;
  const r = cu(n, e.target);
  let i;
  if (e.shiftKey && n.state.selection instanceof Q)
    s(n.state.selection.$anchorCell, e), e.preventDefault();
  else if (e.shiftKey && r && (i = Cn(n.state.selection.$anchor)) != null && ((t = Eo(n, e)) === null || t === void 0 ? void 0 : t.pos) != i.pos)
    s(i, e), e.preventDefault();
  else if (!r) return;
  function s(a, c) {
    let u = Eo(n, c);
    const d = Vt.getState(n.state) == null;
    if (!u || !na(a, u)) if (d) u = a;
    else return;
    const f = new Q(a, u);
    if (d || !n.state.selection.eq(f)) {
      const h = n.state.tr.setSelection(f);
      d && h.setMeta(Vt, a.pos), n.dispatch(h);
    }
  }
  function o() {
    n.root.removeEventListener("mouseup", o), n.root.removeEventListener("dragstart", o), n.root.removeEventListener("mousemove", l), Vt.getState(n.state) != null && n.dispatch(n.state.tr.setMeta(Vt, -1));
  }
  function l(a) {
    const c = a, u = Vt.getState(n.state);
    let d;
    if (u != null) d = n.state.doc.resolve(u);
    else if (cu(n, c.target) != r && (d = Eo(n, e), !d))
      return o();
    d && s(d, c);
  }
  n.root.addEventListener("mouseup", o), n.root.addEventListener("dragstart", o), n.root.addEventListener("mousemove", l);
}
function Gf(n, e, t) {
  if (!(n.state.selection instanceof P)) return null;
  const { $head: r } = n.state.selection;
  for (let i = r.depth - 1; i >= 0; i--) {
    const s = r.node(i);
    if ((t < 0 ? r.index(i) : r.indexAfter(i)) != (t < 0 ? 0 : s.childCount)) return null;
    if (s.type.spec.tableRole == "cell" || s.type.spec.tableRole == "header_cell") {
      const o = r.before(i), l = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
      return n.endOfTextblock(l) ? o : null;
    }
  }
  return null;
}
function cu(n, e) {
  for (; e && e != n.dom; e = e.parentNode) if (e.nodeName == "TD" || e.nodeName == "TH") return e;
  return null;
}
function Eo(n, e) {
  const t = n.posAtCoords({
    left: e.clientX,
    top: e.clientY
  });
  if (!t) return null;
  let { inside: r, pos: i } = t;
  return r >= 0 && Cn(n.state.doc.resolve(r)) || Cn(n.state.doc.resolve(i));
}
var ok = class {
  constructor(e, t) {
    this.node = e, this.defaultCellMinWidth = t, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${t}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), yl(e, this.colgroup, this.table, t), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(e) {
    return e.type != this.node.type ? !1 : (this.node = e, yl(e, this.colgroup, this.table, this.defaultCellMinWidth), !0);
  }
  ignoreMutation(e) {
    return e.type == "attributes" && (e.target == this.table || this.colgroup.contains(e.target));
  }
};
function yl(n, e, t, r, i, s) {
  let o = 0, l = !0, a = e.firstChild;
  const c = n.firstChild;
  if (c) {
    for (let d = 0, f = 0; d < c.childCount; d++) {
      const { colspan: h, colwidth: m } = c.child(d).attrs;
      for (let g = 0; g < h; g++, f++) {
        const y = i == f ? s : m && m[g], b = y ? y + "px" : "";
        if (o += y || r, y || (l = !1), a)
          a.style.width != b && (a.style.width = b), a = a.nextSibling;
        else {
          const E = document.createElement("col");
          E.style.width = b, e.appendChild(E);
        }
      }
    }
    for (; a; ) {
      var u;
      const d = a.nextSibling;
      (u = a.parentNode) === null || u === void 0 || u.removeChild(a), a = d;
    }
    l ? (t.style.width = o + "px", t.style.minWidth = "") : (t.style.width = "", t.style.minWidth = o + "px");
  }
}
const Ge = new Me("tableColumnResizing");
function lk({ handleWidth: n = 5, cellMinWidth: e = 25, defaultCellMinWidth: t = 100, View: r = ok, lastColumnResizable: i = !0 } = {}) {
  const s = new me({
    key: Ge,
    state: {
      init(o, l) {
        var a;
        const c = (a = s.spec) === null || a === void 0 || (a = a.props) === null || a === void 0 ? void 0 : a.nodeViews, u = ze(l.schema).table.name;
        return r && c && (c[u] = (d, f) => new r(d, t, f)), new ak(-1, !1);
      },
      apply(o, l) {
        return l.apply(o);
      }
    },
    props: {
      attributes: (o) => {
        const l = Ge.getState(o);
        return l && l.activeHandle > -1 ? { class: "resize-cursor" } : {};
      },
      handleDOMEvents: {
        mousemove: (o, l) => {
          ck(o, l, n, i);
        },
        mouseleave: (o) => {
          uk(o);
        },
        mousedown: (o, l) => {
          dk(o, l, e, t);
        }
      },
      decorations: (o) => {
        const l = Ge.getState(o);
        if (l && l.activeHandle > -1) return gk(o, l.activeHandle);
      },
      nodeViews: {}
    }
  });
  return s;
}
var ak = class Ni {
  constructor(e, t) {
    this.activeHandle = e, this.dragging = t;
  }
  apply(e) {
    const t = this, r = e.getMeta(Ge);
    if (r && r.setHandle != null) return new Ni(r.setHandle, !1);
    if (r && r.setDragging !== void 0) return new Ni(t.activeHandle, r.setDragging);
    if (t.activeHandle > -1 && e.docChanged) {
      let i = e.mapping.map(t.activeHandle, -1);
      return ml(e.doc.resolve(i)) || (i = -1), new Ni(i, t.dragging);
    }
    return t;
  }
};
function ck(n, e, t, r) {
  if (!n.editable) return;
  const i = Ge.getState(n.state);
  if (i && !i.dragging) {
    const s = hk(e.target);
    let o = -1;
    if (s) {
      const { left: l, right: a } = s.getBoundingClientRect();
      e.clientX - l <= t ? o = uu(n, e, "left", t) : a - e.clientX <= t && (o = uu(n, e, "right", t));
    }
    if (o != i.activeHandle) {
      if (!r && o !== -1) {
        const l = n.state.doc.resolve(o), a = l.node(-1), c = ce.get(a), u = l.start(-1);
        if (c.colCount(l.pos - u) + l.nodeAfter.attrs.colspan - 1 == c.width - 1) return;
      }
      Jf(n, o);
    }
  }
}
function uk(n) {
  if (!n.editable) return;
  const e = Ge.getState(n.state);
  e && e.activeHandle > -1 && !e.dragging && Jf(n, -1);
}
function dk(n, e, t, r) {
  var i;
  if (!n.editable) return !1;
  const s = (i = n.dom.ownerDocument.defaultView) !== null && i !== void 0 ? i : window, o = Ge.getState(n.state);
  if (!o || o.activeHandle == -1 || o.dragging) return !1;
  const l = n.state.doc.nodeAt(o.activeHandle), a = fk(n, o.activeHandle, l.attrs);
  n.dispatch(n.state.tr.setMeta(Ge, { setDragging: {
    startX: e.clientX,
    startWidth: a
  } }));
  function c(d) {
    s.removeEventListener("mouseup", c), s.removeEventListener("mousemove", u);
    const f = Ge.getState(n.state);
    f != null && f.dragging && (pk(n, f.activeHandle, du(f.dragging, d, t)), n.dispatch(n.state.tr.setMeta(Ge, { setDragging: null })));
  }
  function u(d) {
    if (!d.which) return c(d);
    const f = Ge.getState(n.state);
    if (f && f.dragging) {
      const h = du(f.dragging, d, t);
      fu(n, f.activeHandle, h, r);
    }
  }
  return fu(n, o.activeHandle, a, r), s.addEventListener("mouseup", c), s.addEventListener("mousemove", u), e.preventDefault(), !0;
}
function fk(n, e, { colspan: t, colwidth: r }) {
  const i = r && r[r.length - 1];
  if (i) return i;
  const s = n.domAtPos(e);
  let o = s.node.childNodes[s.offset].offsetWidth, l = t;
  if (r)
    for (let a = 0; a < t; a++) r[a] && (o -= r[a], l--);
  return o / l;
}
function hk(n) {
  for (; n && n.nodeName != "TD" && n.nodeName != "TH"; ) n = n.classList && n.classList.contains("ProseMirror") ? null : n.parentNode;
  return n;
}
function uu(n, e, t, r) {
  const i = t == "right" ? -r : r, s = n.posAtCoords({
    left: e.clientX + i,
    top: e.clientY
  });
  if (!s) return -1;
  const { pos: o } = s, l = Cn(n.state.doc.resolve(o));
  if (!l) return -1;
  if (t == "right") return l.pos;
  const a = ce.get(l.node(-1)), c = l.start(-1), u = a.map.indexOf(l.pos - c);
  return u % a.width == 0 ? -1 : c + a.map[u - 1];
}
function du(n, e, t) {
  const r = e.clientX - n.startX;
  return Math.max(t, n.startWidth + r);
}
function Jf(n, e) {
  n.dispatch(n.state.tr.setMeta(Ge, { setHandle: e }));
}
function pk(n, e, t) {
  const r = n.state.doc.resolve(e), i = r.node(-1), s = ce.get(i), o = r.start(-1), l = s.colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1, a = n.state.tr;
  for (let c = 0; c < s.height; c++) {
    const u = c * s.width + l;
    if (c && s.map[u] == s.map[u - s.width]) continue;
    const d = s.map[u], f = i.nodeAt(d).attrs, h = f.colspan == 1 ? 0 : l - s.colCount(d);
    if (f.colwidth && f.colwidth[h] == t) continue;
    const m = f.colwidth ? f.colwidth.slice() : mk(f.colspan);
    m[h] = t, a.setNodeMarkup(o + d, null, {
      ...f,
      colwidth: m
    });
  }
  a.docChanged && n.dispatch(a);
}
function fu(n, e, t, r) {
  const i = n.state.doc.resolve(e), s = i.node(-1), o = i.start(-1), l = ce.get(s).colCount(i.pos - o) + i.nodeAfter.attrs.colspan - 1;
  let a = n.domAtPos(i.start(-1)).node;
  for (; a && a.nodeName != "TABLE"; ) a = a.parentNode;
  a && yl(s, a.firstChild, a, r, l, t);
}
function mk(n) {
  return Array(n).fill(0);
}
function gk(n, e) {
  const t = [], r = n.doc.resolve(e), i = r.node(-1);
  if (!i) return ie.empty;
  const s = ce.get(i), o = r.start(-1), l = s.colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1;
  for (let c = 0; c < s.height; c++) {
    const u = l + c * s.width;
    if ((l == s.width - 1 || s.map[u] != s.map[u + 1]) && (c == 0 || s.map[u] != s.map[u - s.width])) {
      var a;
      const d = s.map[u], f = o + d + i.nodeAt(d).nodeSize - 1, h = document.createElement("div");
      h.className = "column-resize-handle", !((a = Ge.getState(n)) === null || a === void 0) && a.dragging && t.push(_e.node(o + d, o + d + i.nodeAt(d).nodeSize, { class: "column-resize-dragging" })), t.push(_e.widget(f, h));
    }
  }
  return ie.create(n.doc, t);
}
function yk({ allowTableNodeSelection: n = !1 } = {}) {
  return new me({
    key: Vt,
    state: {
      init() {
        return null;
      },
      apply(e, t) {
        const r = e.getMeta(Vt);
        if (r != null) return r == -1 ? null : r;
        if (t == null || !e.docChanged) return t;
        const { deleted: i, pos: s } = e.mapping.mapResult(t);
        return i ? null : s;
      }
    },
    props: {
      decorations: N1,
      handleDOMEvents: { mousedown: sk },
      createSelectionBetween(e) {
        return Vt.getState(e.state) != null ? e.state.selection : null;
      },
      handleTripleClick: rk,
      handleKeyDown: nk,
      handlePaste: ik
    },
    appendTransaction(e, t, r) {
      return D1(r, jf(r, t), n);
    }
  });
}
function bl(n, e) {
  return e ? ["width", `${Math.max(e, n)}px`] : ["min-width", `${n}px`];
}
function hu(n, e, t, r, i, s) {
  var o;
  let l = 0, a = !0, c = e.firstChild;
  const u = n.firstChild;
  if (u !== null)
    for (let d = 0, f = 0; d < u.childCount; d += 1) {
      const { colspan: h, colwidth: m } = u.child(d).attrs;
      for (let g = 0; g < h; g += 1, f += 1) {
        const y = i === f ? s : m && m[g], b = y ? `${y}px` : "";
        if (l += y || r, y || (a = !1), c) {
          if (c.style.width !== b) {
            const [E, C] = bl(r, y);
            c.style.setProperty(E, C);
          }
          c = c.nextSibling;
        } else {
          const E = document.createElement("col"), [C, L] = bl(r, y);
          E.style.setProperty(C, L), e.appendChild(E);
        }
      }
    }
  for (; c; ) {
    const d = c.nextSibling;
    (o = c.parentNode) === null || o === void 0 || o.removeChild(c), c = d;
  }
  a ? (t.style.width = `${l}px`, t.style.minWidth = "") : (t.style.width = "", t.style.minWidth = `${l}px`);
}
class bk {
  constructor(e, t) {
    this.node = e, this.cellMinWidth = t, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.colgroup = this.table.appendChild(document.createElement("colgroup")), hu(e, this.colgroup, this.table, t), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
  }
  update(e) {
    return e.type !== this.node.type ? !1 : (this.node = e, hu(e, this.colgroup, this.table, this.cellMinWidth), !0);
  }
  ignoreMutation(e) {
    return e.type === "attributes" && (e.target === this.table || this.colgroup.contains(e.target));
  }
}
function kk(n, e, t, r) {
  let i = 0, s = !0;
  const o = [], l = n.firstChild;
  if (!l)
    return {};
  for (let d = 0, f = 0; d < l.childCount; d += 1) {
    const { colspan: h, colwidth: m } = l.child(d).attrs;
    for (let g = 0; g < h; g += 1, f += 1) {
      const y = t === f ? r : m && m[g];
      i += y || e, y || (s = !1);
      const [b, E] = bl(e, y);
      o.push([
        "col",
        { style: `${b}: ${E}` }
      ]);
    }
  }
  const a = s ? `${i}px` : "", c = s ? "" : `${i}px`;
  return { colgroup: ["colgroup", {}, ...o], tableWidth: a, tableMinWidth: c };
}
function pu(n, e) {
  return n.createAndFill();
}
function Sk(n) {
  if (n.cached.tableNodeTypes)
    return n.cached.tableNodeTypes;
  const e = {};
  return Object.keys(n.nodes).forEach((t) => {
    const r = n.nodes[t];
    r.spec.tableRole && (e[r.spec.tableRole] = r);
  }), n.cached.tableNodeTypes = e, e;
}
function wk(n, e, t, r, i) {
  const s = Sk(n), o = [], l = [];
  for (let c = 0; c < t; c += 1) {
    const u = pu(s.cell);
    if (u && l.push(u), r) {
      const d = pu(s.header_cell);
      d && o.push(d);
    }
  }
  const a = [];
  for (let c = 0; c < e; c += 1)
    a.push(s.row.createChecked(null, r && c === 0 ? o : l));
  return s.table.createChecked(null, a);
}
function xk(n) {
  return n instanceof Q;
}
const wi = ({ editor: n }) => {
  const { selection: e } = n.state;
  if (!xk(e))
    return !1;
  let t = 0;
  const r = Tf(e.ranges[0].$from, (s) => s.type.name === "table");
  return r == null || r.node.descendants((s) => {
    if (s.type.name === "table")
      return !1;
    ["tableCell", "tableHeader"].includes(s.type.name) && (t += 1);
  }), t === e.ranges.length ? (n.commands.deleteTable(), !0) : !1;
}, Ck = Se.create({
  name: "table",
  // @ts-ignore
  addOptions() {
    return {
      HTMLAttributes: {},
      resizable: !1,
      renderWrapper: !1,
      handleWidth: 5,
      cellMinWidth: 25,
      // TODO: fix
      View: bk,
      lastColumnResizable: !0,
      allowTableNodeSelection: !1
    };
  },
  content: "tableRow+",
  tableRole: "table",
  isolating: !0,
  group: "block",
  parseHTML() {
    return [{ tag: "table" }];
  },
  renderHTML({ node: n, HTMLAttributes: e }) {
    const { colgroup: t, tableWidth: r, tableMinWidth: i } = kk(n, this.options.cellMinWidth), s = [
      "table",
      J(this.options.HTMLAttributes, e, {
        style: r ? `width: ${r}` : `min-width: ${i}`
      }),
      t,
      ["tbody", 0]
    ];
    return this.options.renderWrapper ? ["div", { class: "tableWrapper" }, s] : s;
  },
  addCommands() {
    return {
      insertTable: ({ rows: n = 3, cols: e = 3, withHeaderRow: t = !0 } = {}) => ({ tr: r, dispatch: i, editor: s }) => {
        const o = wk(s.schema, n, e, t);
        if (i) {
          const l = r.selection.from + 1;
          r.replaceSelectionWith(o).scrollIntoView().setSelection(P.near(r.doc.resolve(l)));
        }
        return !0;
      },
      addColumnBefore: () => ({ state: n, dispatch: e }) => B1(n, e),
      addColumnAfter: () => ({ state: n, dispatch: e }) => _1(n, e),
      deleteColumn: () => ({ state: n, dispatch: e }) => F1(n, e),
      addRowBefore: () => ({ state: n, dispatch: e }) => $1(n, e),
      addRowAfter: () => ({ state: n, dispatch: e }) => V1(n, e),
      deleteRow: () => ({ state: n, dispatch: e }) => U1(n, e),
      deleteTable: () => ({ state: n, dispatch: e }) => X1(n, e),
      mergeCells: () => ({ state: n, dispatch: e }) => nu(n, e),
      splitCell: () => ({ state: n, dispatch: e }) => ru(n, e),
      toggleHeaderColumn: () => ({ state: n, dispatch: e }) => Wr("column")(n, e),
      toggleHeaderRow: () => ({ state: n, dispatch: e }) => Wr("row")(n, e),
      toggleHeaderCell: () => ({ state: n, dispatch: e }) => J1(n, e),
      mergeOrSplit: () => ({ state: n, dispatch: e }) => nu(n, e) ? !0 : ru(n, e),
      setCellAttribute: (n, e) => ({ state: t, dispatch: r }) => q1(n, e)(t, r),
      goToNextCell: () => ({ state: n, dispatch: e }) => su(1)(n, e),
      goToPreviousCell: () => ({ state: n, dispatch: e }) => su(-1)(n, e),
      fixTables: () => ({ state: n, dispatch: e }) => (e && jf(n), !0),
      setCellSelection: (n) => ({ tr: e, dispatch: t }) => {
        if (t) {
          const r = Q.create(e.doc, n.anchorCell, n.headCell);
          e.setSelection(r);
        }
        return !0;
      }
    };
  },
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.goToNextCell() ? !0 : this.editor.can().addRowAfter() ? this.editor.chain().addRowAfter().goToNextCell().run() : !1,
      "Shift-Tab": () => this.editor.commands.goToPreviousCell(),
      Backspace: wi,
      "Mod-Backspace": wi,
      Delete: wi,
      "Mod-Delete": wi
    };
  },
  addProseMirrorPlugins() {
    return [
      ...this.options.resizable && this.editor.isEditable ? [
        lk({
          handleWidth: this.options.handleWidth,
          cellMinWidth: this.options.cellMinWidth,
          defaultCellMinWidth: this.options.cellMinWidth,
          View: this.options.View,
          lastColumnResizable: this.options.lastColumnResizable
        })
      ] : [],
      yk({
        allowTableNodeSelection: this.options.allowTableNodeSelection
      })
    ];
  },
  extendNodeSchema(n) {
    const e = {
      name: n.name,
      options: n.options,
      storage: n.storage
    };
    return {
      tableRole: $(R(n, "tableRole", e))
    };
  }
}), Tk = Se.create({
  name: "tableRow",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  content: "(tableCell | tableHeader)*",
  tableRole: "row",
  parseHTML() {
    return [
      { tag: "tr" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["tr", J(this.options.HTMLAttributes, n), 0];
  }
}), Ek = Se.create({
  name: "tableCell",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  content: "block+",
  addAttributes() {
    return {
      colspan: {
        default: 1
      },
      rowspan: {
        default: 1
      },
      colwidth: {
        default: null,
        parseHTML: (n) => {
          const e = n.getAttribute("colwidth");
          return e ? e.split(",").map((r) => parseInt(r, 10)) : null;
        }
      }
    };
  },
  tableRole: "cell",
  isolating: !0,
  parseHTML() {
    return [
      { tag: "td" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["td", J(this.options.HTMLAttributes, n), 0];
  }
}), Ak = Se.create({
  name: "tableHeader",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  content: "block+",
  addAttributes() {
    return {
      colspan: {
        default: 1
      },
      rowspan: {
        default: 1
      },
      colwidth: {
        default: null,
        parseHTML: (n) => {
          const e = n.getAttribute("colwidth");
          return e ? e.split(",").map((r) => parseInt(r, 10)) : null;
        }
      }
    };
  },
  tableRole: "header_cell",
  isolating: !0,
  parseHTML() {
    return [
      { tag: "th" }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["th", J(this.options.HTMLAttributes, n), 0];
  }
}), Mk = (n) => {
  if (!n.children.length)
    return;
  const e = n.querySelectorAll("span");
  e && e.forEach((t) => {
    var r, i;
    const s = t.getAttribute("style"), o = (i = (r = t.parentElement) === null || r === void 0 ? void 0 : r.closest("span")) === null || i === void 0 ? void 0 : i.getAttribute("style");
    t.setAttribute("style", `${o};${s}`);
  });
}, vk = Ke.create({
  name: "textStyle",
  priority: 101,
  addOptions() {
    return {
      HTMLAttributes: {},
      mergeNestedSpanStyles: !1
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (n) => n.hasAttribute("style") ? (this.options.mergeNestedSpanStyles && Mk(n), {}) : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["span", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      removeEmptyTextStyle: () => ({ tr: n }) => {
        const { selection: e } = n;
        return n.doc.nodesBetween(e.from, e.to, (t, r) => {
          if (t.isTextblock)
            return !0;
          t.marks.filter((i) => i.type === this.type).some((i) => Object.values(i.attrs).some((s) => !!s)) || n.removeMark(r, r + t.nodeSize, this.type);
        }), !0;
      }
    };
  }
}), Ok = pe.create({
  name: "color",
  addOptions() {
    return {
      types: ["textStyle"]
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          color: {
            default: null,
            parseHTML: (n) => {
              var e;
              return (e = n.style.color) === null || e === void 0 ? void 0 : e.replace(/['"]+/g, "");
            },
            renderHTML: (n) => n.color ? {
              style: `color: ${n.color}`
            } : {}
          }
        }
      }
    ];
  },
  addCommands() {
    return {
      setColor: (n) => ({ chain: e }) => e().setMark("textStyle", { color: n }).run(),
      unsetColor: () => ({ chain: n }) => n().setMark("textStyle", { color: null }).removeEmptyTextStyle().run()
    };
  }
}), Nk = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/, Rk = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g, Lk = Ke.create({
  name: "highlight",
  addOptions() {
    return {
      multicolor: !1,
      HTMLAttributes: {}
    };
  },
  addAttributes() {
    return this.options.multicolor ? {
      color: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-color") || n.style.backgroundColor,
        renderHTML: (n) => n.color ? {
          "data-color": n.color,
          style: `background-color: ${n.color}; color: inherit`
        } : {}
      }
    } : {};
  },
  parseHTML() {
    return [
      {
        tag: "mark"
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["mark", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setHighlight: (n) => ({ commands: e }) => e.setMark(this.name, n),
      toggleHighlight: (n) => ({ commands: e }) => e.toggleMark(this.name, n),
      unsetHighlight: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-h": () => this.editor.commands.toggleHighlight()
    };
  },
  addInputRules() {
    return [
      xn({
        find: Nk,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Zt({
        find: Rk,
        type: this.type
      })
    ];
  }
}), Dk = pe.create({
  name: "fontFamily",
  addOptions() {
    return {
      types: ["textStyle"]
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontFamily: {
            default: null,
            parseHTML: (n) => n.style.fontFamily,
            renderHTML: (n) => n.fontFamily ? {
              style: `font-family: ${n.fontFamily}`
            } : {}
          }
        }
      }
    ];
  },
  addCommands() {
    return {
      setFontFamily: (n) => ({ chain: e }) => e().setMark("textStyle", { fontFamily: n }).run(),
      unsetFontFamily: () => ({ chain: n }) => n().setMark("textStyle", { fontFamily: null }).removeEmptyTextStyle().run()
    };
  }
}), Ik = Ke.create({
  name: "subscript",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "sub"
      },
      {
        style: "vertical-align",
        getAttrs(n) {
          return n !== "sub" ? !1 : null;
        }
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["sub", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setSubscript: () => ({ commands: n }) => n.setMark(this.name),
      toggleSubscript: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetSubscript: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-,": () => this.editor.commands.toggleSubscript()
    };
  }
}), Pk = Ke.create({
  name: "superscript",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "sup"
      },
      {
        style: "vertical-align",
        getAttrs(n) {
          return n !== "super" ? !1 : null;
        }
      }
    ];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["sup", J(this.options.HTMLAttributes, n), 0];
  },
  addCommands() {
    return {
      setSuperscript: () => ({ commands: n }) => n.setMark(this.name),
      toggleSuperscript: () => ({ commands: n }) => n.toggleMark(this.name),
      unsetSuperscript: () => ({ commands: n }) => n.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-.": () => this.editor.commands.toggleSuperscript()
    };
  }
}), Bk = /^((?:https?:)?\/\/)?((?:www|m|music)\.)?((?:youtube\.com|youtu\.be|youtube-nocookie\.com))(\/(?:[\w-]+\?v=|embed\/|v\/)?)([\w-]+)(\S+)?$/, _k = /^((?:https?:)?\/\/)?((?:www|m|music)\.)?((?:youtube\.com|youtu\.be|youtube-nocookie\.com))(\/(?:[\w-]+\?v=|embed\/|v\/)?)([\w-]+)(\S+)?$/g, Yf = (n) => n.match(Bk), zk = (n, e) => e ? "https://www.youtube-nocookie.com/embed/videoseries?list=" : n ? "https://www.youtube-nocookie.com/embed/" : "https://www.youtube.com/embed/", Fk = (n) => n.searchParams.has("v") ? { id: n.searchParams.get("v") } : n.hostname === "youtu.be" || n.pathname.includes("shorts") || n.pathname.includes("live") ? { id: n.pathname.split("/").pop() } : n.searchParams.has("list") ? { id: n.searchParams.get("list"), isPlaylist: !0 } : null, Hk = (n) => {
  var e;
  const { url: t, allowFullscreen: r, autoplay: i, ccLanguage: s, ccLoadPolicy: o, controls: l, disableKBcontrols: a, enableIFrameApi: c, endTime: u, interfaceLanguage: d, ivLoadPolicy: f, loop: h, modestBranding: m, nocookie: g, origin: y, playlist: b, progressBarColor: E, startAt: C, rel: L } = n;
  if (!Yf(t))
    return null;
  if (t.includes("/embed/"))
    return t;
  const I = new URL(t), { id: V, isPlaylist: K } = (e = Fk(I)) !== null && e !== void 0 ? e : {};
  if (!V)
    return null;
  const v = new URL(`${zk(g, K)}${V}`);
  return I.searchParams.has("t") && v.searchParams.set("start", I.searchParams.get("t").replaceAll("s", "")), r === !1 && v.searchParams.set("fs", "0"), i && v.searchParams.set("autoplay", "1"), s && v.searchParams.set("cc_lang_pref", s), o && v.searchParams.set("cc_load_policy", "1"), l || v.searchParams.set("controls", "0"), a && v.searchParams.set("disablekb", "1"), c && v.searchParams.set("enablejsapi", "1"), u && v.searchParams.set("end", u.toString()), d && v.searchParams.set("hl", d), f && v.searchParams.set("iv_load_policy", f.toString()), h && v.searchParams.set("loop", "1"), m && v.searchParams.set("modestbranding", "1"), y && v.searchParams.set("origin", y), b && v.searchParams.set("playlist", b), C && v.searchParams.set("start", C.toString()), E && v.searchParams.set("color", E), L !== void 0 && v.searchParams.set("rel", L.toString()), v.toString();
}, $k = Se.create({
  name: "youtube",
  addOptions() {
    return {
      addPasteHandler: !0,
      allowFullscreen: !0,
      autoplay: !1,
      ccLanguage: void 0,
      ccLoadPolicy: void 0,
      controls: !0,
      disableKBcontrols: !1,
      enableIFrameApi: !1,
      endTime: 0,
      height: 480,
      interfaceLanguage: void 0,
      ivLoadPolicy: 0,
      loop: !1,
      modestBranding: !1,
      HTMLAttributes: {},
      inline: !1,
      nocookie: !1,
      origin: "",
      playlist: "",
      progressBarColor: void 0,
      width: 640,
      rel: 1
    };
  },
  inline() {
    return this.options.inline;
  },
  group() {
    return this.options.inline ? "inline" : "block";
  },
  draggable: !0,
  addAttributes() {
    return {
      src: {
        default: null
      },
      start: {
        default: 0
      },
      width: {
        default: this.options.width
      },
      height: {
        default: this.options.height
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "div[data-youtube-video] iframe"
      }
    ];
  },
  addCommands() {
    return {
      setYoutubeVideo: (n) => ({ commands: e }) => Yf(n.src) ? e.insertContent({
        type: this.name,
        attrs: n
      }) : !1
    };
  },
  addPasteRules() {
    return this.options.addPasteHandler ? [
      Vb({
        find: _k,
        type: this.type,
        getAttributes: (n) => ({ src: n.input })
      })
    ] : [];
  },
  renderHTML({ HTMLAttributes: n }) {
    const e = Hk({
      url: n.src,
      allowFullscreen: this.options.allowFullscreen,
      autoplay: this.options.autoplay,
      ccLanguage: this.options.ccLanguage,
      ccLoadPolicy: this.options.ccLoadPolicy,
      controls: this.options.controls,
      disableKBcontrols: this.options.disableKBcontrols,
      enableIFrameApi: this.options.enableIFrameApi,
      endTime: this.options.endTime,
      interfaceLanguage: this.options.interfaceLanguage,
      ivLoadPolicy: this.options.ivLoadPolicy,
      loop: this.options.loop,
      modestBranding: this.options.modestBranding,
      nocookie: this.options.nocookie,
      origin: this.options.origin,
      playlist: this.options.playlist,
      progressBarColor: this.options.progressBarColor,
      startAt: n.start || 0,
      rel: this.options.rel
    });
    return n.src = e, [
      "div",
      { "data-youtube-video": "" },
      [
        "iframe",
        J(this.options.HTMLAttributes, {
          width: this.options.width,
          height: this.options.height,
          allowfullscreen: this.options.allowFullscreen,
          autoplay: this.options.autoplay,
          ccLanguage: this.options.ccLanguage,
          ccLoadPolicy: this.options.ccLoadPolicy,
          disableKBcontrols: this.options.disableKBcontrols,
          enableIFrameApi: this.options.enableIFrameApi,
          endTime: this.options.endTime,
          interfaceLanguage: this.options.interfaceLanguage,
          ivLoadPolicy: this.options.ivLoadPolicy,
          loop: this.options.loop,
          modestBranding: this.options.modestBranding,
          origin: this.options.origin,
          playlist: this.options.playlist,
          progressBarColor: this.options.progressBarColor,
          rel: this.options.rel
        }, n)
      ]
    ];
  }
}), Vk = pe.create({
  name: "characterCount",
  addOptions() {
    return {
      limit: null,
      mode: "textSize",
      textCounter: (n) => n.length,
      wordCounter: (n) => n.split(" ").filter((e) => e !== "").length
    };
  },
  addStorage() {
    return {
      characters: () => 0,
      words: () => 0
    };
  },
  onBeforeCreate() {
    this.storage.characters = (n) => {
      const e = (n == null ? void 0 : n.node) || this.editor.state.doc;
      if (((n == null ? void 0 : n.mode) || this.options.mode) === "textSize") {
        const r = e.textBetween(0, e.content.size, void 0, " ");
        return this.options.textCounter(r);
      }
      return e.nodeSize;
    }, this.storage.words = (n) => {
      const e = (n == null ? void 0 : n.node) || this.editor.state.doc, t = e.textBetween(0, e.content.size, " ", " ");
      return this.options.wordCounter(t);
    };
  },
  addProseMirrorPlugins() {
    let n = !1;
    return [
      new me({
        key: new Me("characterCount"),
        appendTransaction: (e, t, r) => {
          if (n)
            return;
          const i = this.options.limit;
          if (i == null || i === 0) {
            n = !0;
            return;
          }
          const s = this.storage.characters({ node: r.doc });
          if (s > i) {
            const o = s - i, l = 0, a = o;
            console.warn(`[CharacterCount] Initial content exceeded limit of ${i} characters. Content was automatically trimmed.`);
            const c = r.tr.deleteRange(l, a);
            return n = !0, c;
          }
          n = !0;
        },
        filterTransaction: (e, t) => {
          const r = this.options.limit;
          if (!e.docChanged || r === 0 || r === null || r === void 0)
            return !0;
          const i = this.storage.characters({ node: t.doc }), s = this.storage.characters({ node: e.doc });
          if (s <= r || i > r && s > r && s <= i)
            return !0;
          if (i > r && s > r && s > i || !e.getMeta("paste"))
            return !1;
          const l = e.selection.$head.pos, a = s - r, c = l - a, u = l;
          return e.deleteRange(c, u), !(this.storage.characters({ node: e.doc }) > r);
        }
      })
    ];
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function mu(n, e) {
  (e == null || e > n.length) && (e = n.length);
  for (var t = 0, r = Array(e); t < e; t++) r[t] = n[t];
  return r;
}
function Wk(n, e) {
  var t = n == null ? null : typeof Symbol < "u" && n[Symbol.iterator] || n["@@iterator"];
  if (Array.isArray(n) && (t == null || t === (typeof Symbol < "u" && [][Symbol.iterator]) || t === []["@@iterator"])) return n;
  if (t != null) {
    var r, i, s, o, l = [], a = !0, c = !1;
    try {
      if (s = (t = t.call(n)).next, e !== 0) for (; !(a = (r = s.call(t)).done) && (l.push(r.value), l.length !== e); a = !0) ;
    } catch (u) {
      c = !0, i = u;
    } finally {
      try {
        if (!a && t.return != null && (o = t.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw i;
      }
    }
    return l;
  }
}
function Uk() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function jk(n, e) {
  return Wk(n, e) || Kk(n, e) || Uk();
}
function Kk(n, e) {
  if (n) {
    if (typeof n == "string") return mu(n, e);
    var t = {}.toString.call(n).slice(8, -1);
    return t === "Object" && n.constructor && (t = n.constructor.name), t === "Map" || t === "Set" ? Array.from(n) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? mu(n, e) : void 0;
  }
}
const Xf = Object.entries, qk = Object.keys, gu = Object.setPrototypeOf, Gk = Object.isFrozen, Qf = Object.getPrototypeOf, Zf = Object.getOwnPropertyDescriptor;
let ke = Object.freeze, se = Object.seal, Ft = Object.create, eh = typeof Reflect < "u" && Reflect, ys = eh.apply, kl = eh.construct;
ke || (ke = function(e) {
  return e;
});
se || (se = function(e) {
  return e;
});
ys || (ys = function(e, t) {
  for (var r = arguments.length, i = new Array(r > 2 ? r - 2 : 0), s = 2; s < r; s++) i[s - 2] = arguments[s];
  return e.apply(t, i);
});
kl || (kl = function(e) {
  for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
  return new e(...r);
});
const He = Z(Array.prototype.forEach), Jk = Z(Array.prototype.lastIndexOf), yu = Z(Array.prototype.pop), or = Z(Array.prototype.push), bu = Z(Array.prototype.slice), Yk = Z(Array.prototype.splice), Wn = Array.isArray, Ao = ra(Set), Mo = Z(Set.prototype.add), lr = Z(Set.prototype.has), Xk = Z(Set.prototype.delete), Qk = ra(Map), ku = Z(Map.prototype.get), Su = Z(Map.prototype.set), Ot = Z(String.prototype.toLowerCase), vo = Z(String.prototype.toString), Zk = Z(String.prototype.match), ar = Z(String.prototype.replace), Oo = Z(String.prototype.indexOf), eS = Z(String.prototype.trim), tS = Z(Number.prototype.toString), nS = Z(Boolean.prototype.toString), wu = typeof BigInt > "u" ? null : Z(BigInt.prototype.toString), xu = typeof Symbol > "u" ? null : Z(Symbol.prototype.toString), Ie = Z(Object.prototype.hasOwnProperty), cr = Z(Object.prototype.toString), rS = RegExp.prototype.test, fe = function(e, t) {
  return e instanceof RegExp && (e.lastIndex = 0), ys(rS, e, [t]);
}, ut = ra(TypeError);
function Z(n) {
  return function(e) {
    for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
    return ys(n, e, r);
  };
}
function ra(n) {
  return function() {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    return kl(n, t);
  };
}
function j(n, e) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ot;
  if (gu && gu(n, null), !Wn(e)) return n;
  let r = e.length;
  for (; r--; ) {
    let i = e[r];
    if (typeof i == "string") {
      const s = t(i);
      s !== i && (Gk(e) || (e[r] = s), i = s);
    }
    n[i] = !0;
  }
  return n;
}
function iS(n) {
  for (let e = 0; e < n.length; e++) Ie(n, e) || (n[e] = null);
  return n;
}
function bs(n) {
  const e = Ft(null);
  for (const r of Xf(n)) {
    var t = jk(r, 2);
    const i = t[0], s = t[1];
    Ie(n, i) && (Wn(s) ? e[i] = iS(s) : s && typeof s == "object" && s.constructor === Object ? e[i] = bs(s) : e[i] = s);
  }
  return e;
}
function pr(n) {
  const e = Ft(null), t = qk(n);
  let r = t.length;
  for (; r--; ) e[t[r]] = n[t[r]];
  return e;
}
function sS(n) {
  switch (typeof n) {
    case "string":
      return n;
    case "number":
      return tS(n);
    case "boolean":
      return nS(n);
    case "bigint":
      return wu ? wu(n) : "0";
    case "symbol":
      return xu ? xu(n) : "Symbol()";
    case "undefined":
      return cr(n);
    case "function":
    case "object": {
      if (n === null) return cr(n);
      const e = n, t = Xe(e, "toString");
      if (typeof t == "function") {
        const r = t(e);
        return typeof r == "string" ? r : cr(r);
      }
      return cr(n);
    }
    default:
      return cr(n);
  }
}
function Xe(n, e) {
  for (; n !== null; ) {
    const r = Zf(n, e);
    if (r) {
      if (r.get) return Z(r.get);
      if (typeof r.value == "function") return Z(r.value);
    }
    n = Qf(n);
  }
  function t() {
    return null;
  }
  return t;
}
function oS(n, e) {
  for (; n !== null; ) {
    const t = Zf(n, e);
    if (t) return t.get ? Z(t.get) : null;
    n = Qf(n);
  }
  return null;
}
function lS(n) {
  if (!n) return !1;
  try {
    return fe(n, ""), !0;
  } catch {
    return !1;
  }
}
const Cu = ke([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), No = ke([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Ro = ke([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), aS = ke([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Lo = ke([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), cS = ke([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Tu = ke(["#text"]), Eu = ke([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Do = ke([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Au = ke([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), xi = ke([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), uS = se(/{{[\w\W]*|^[\w\W]*}}/g), dS = se(/<%[\w\W]*|^[\w\W]*%>/g), fS = se(/\${[\w\W]*/g), Mu = se(/{{|}}|\${|<%|%>/), hS = se(/[^\t\n\f\r ]/), vu = se(/\u0000/g), pS = se(/^data-[\-\w.\u00B7-\uFFFF]+$/), mS = se(/^aria-[\-\w]+$/), Ou = se(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), gS = se(/^(?:\w+script|data):/i), yS = se(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), bS = se(/^html$/i), kS = se(/^[a-z][.\w]*(-[.\w]+)+$/i), Io = se(/<[/\w!]/g), SS = se(/<[/\w]/g), wS = se(/<[/\w]|^-?>|--!?>|<!-$/g), xS = se(/<\/no(script|embed|frames)/i), Nu = se(/\/>/i), CS = se(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), TS = se(/^[\r\n\t ]+/), X = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, ES = ke(j({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), AS = ke(j({}, ["textarea", "title"])), MS = ke(j({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), vS = function() {
  return typeof window > "u" ? null : window;
}, OS = function(e, t) {
  if (typeof e != "object" || typeof e.createPolicy != "function") return null;
  let r = null;
  const i = "data-tt-policy-suffix";
  t && t.hasAttribute(i) && (r = t.getAttribute(i));
  const s = "dompurify" + (r ? "#" + r : "");
  try {
    return e.createPolicy(s, {
      createHTML(o) {
        return o;
      },
      createScriptURL(o) {
        return o;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + s + " could not be created."), null;
  }
}, Ru = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Bt = function(e, t, r, i) {
  return Ie(e, t) && Wn(e[t]) ? j(i.base ? pr(i.base) : {}, e[t], i.transform) : r;
}, Po = function(e, t, r) {
  const i = Ie(e, t) ? e[t] : void 0;
  return i && typeof i == "object" ? bs(i) : r;
};
function th() {
  let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : vS();
  const e = (M) => th(M);
  if (e.version = "3.5.1", e.removed = [], !n || !n.document || n.document.nodeType !== X.document || !n.Element)
    return e.isSupported = !1, e;
  let t = n.document;
  const r = t, i = r.currentScript, s = n.HTMLTemplateElement, o = n.Node, l = n.Element, a = n.NodeFilter, c = n.DOMParser, u = n.MutationObserver, d = n.trustedTypes, f = l.prototype, h = Xe(f, "remove"), m = Xe(f, "removeChild"), g = Xe(f, "removeAttributeNode"), y = Xe(f, "nextSibling"), b = Xe(f, "childNodes"), E = Xe(f, "parentNode"), C = Xe(f, "shadowRoot"), L = Xe(f, "attributes"), I = o && o.prototype ? Xe(o.prototype, "nodeType") : null, V = o && o.prototype ? Xe(o.prototype, "nodeName") : null, K = o && o.prototype ? Xe(o.prototype, "ownerDocument") : null, v = function(p) {
    return I ? I(p) : p.nodeType;
  }, U = function(p) {
    return V ? V(p) : p.nodeName;
  }, ue = oS(f, "namespaceURI"), et = function(p) {
    return ue ? ue(p) : p.namespaceURI;
  }, An = function(p) {
    return v(p) === X.element ? L(p) : null;
  };
  if (typeof s == "function") {
    const M = t.createElement("template");
    M.content && M.content.ownerDocument && (t = M.content.ownerDocument);
  }
  let ee, Fe = "", qe, T = !1, F = 0;
  const q = function() {
    if (F > 0) throw ut('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, ge = function(p) {
    q(), F++;
    try {
      return ee.createHTML(p);
    } finally {
      F--;
    }
  }, tt = function(p) {
    return ee && $s ? ge(p) : p;
  }, nn = function(p) {
    q(), F++;
    try {
      return ee.createScriptURL(p);
    } finally {
      F--;
    }
  }, ih = function() {
    return T || (qe = OS(d, i), T = !0), qe;
  }, qr = t, Ps = qr.implementation, sh = qr.createNodeIterator, oh = qr.createDocumentFragment, lh = qr.getElementsByTagName, ah = r.importNode;
  let de = Ru();
  e.isSupported = typeof Xf == "function" && typeof E == "function" && Ps && Ps.createHTMLDocument !== void 0;
  const ch = uS, uh = dS, dh = fS, fh = pS, hh = mS, ph = gS, mh = yS, gh = kS;
  let ia = Ou, ne = null;
  const Bs = j({}, [
    ...Cu,
    ...No,
    ...Ro,
    ...Lo,
    ...Tu
  ]);
  let re = null;
  const _s = j({}, [
    ...Eu,
    ...Do,
    ...Au,
    ...xi
  ]);
  let ot = null, Qn = null, sa = null;
  const Dt = Object.seal(Ft(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let oa = !0, zs = !0, la = !1, Fs = !0, St = !1, rn = !0, sn = !1, Gr = !1, Jr = null, Yr = null, Hs = !1, Mn = !1, Xr = !1, $s = !1, aa = !0, ca = !1;
  const ua = "user-content-";
  let Vs = !0, Ws = !1, wt = null, on = null, vn = !1, ln = null;
  const da = j({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let fa = null;
  const ha = j({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let pa = null;
  const ma = j({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), Qr = "http://www.w3.org/1998/Math/MathML", Zr = "http://www.w3.org/2000/svg", nt = "http://www.w3.org/1999/xhtml";
  let On = nt, Us = !1, ga = null;
  const yh = j({}, [
    Qr,
    Zr,
    nt
  ], vo), bh = ke(j({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let js = null;
  const kh = ke(j({}, ["annotation-xml"]));
  let Ks = null;
  const Sh = ke(Ft(null)), wh = j({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Nn = null;
  const xh = ["application/xhtml+xml", "text/html"], Ch = "text/html";
  let oe = null, Zn = null, ei = null;
  const Th = t.createElement("form"), ya = function(p) {
    return p instanceof RegExp || p instanceof Function;
  }, ti = function() {
    let p = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!p || typeof p != "object") && (p = {}), p = bs(p), Nn = xh.indexOf(p.PARSER_MEDIA_TYPE) === -1 ? Ch : p.PARSER_MEDIA_TYPE, oe = Nn === "application/xhtml+xml" ? vo : Ot, ne = Bt(p, "ALLOWED_TAGS", Bs, { transform: oe }), re = Bt(p, "ALLOWED_ATTR", _s, { transform: oe }), ga = Bt(p, "ALLOWED_NAMESPACES", yh, { transform: vo }), pa = Bt(p, "ADD_URI_SAFE_ATTR", ma, {
      transform: oe,
      base: ma
    }), fa = Bt(p, "ADD_DATA_URI_TAGS", ha, {
      transform: oe,
      base: ha
    }), ln = Bt(p, "FORBID_CONTENTS", da, { transform: oe }), Qn = Bt(p, "FORBID_TAGS", Ft(null), { transform: oe }), sa = Bt(p, "FORBID_ATTR", Ft(null), { transform: oe }), vn = Ie(p, "USE_PROFILES") ? p.USE_PROFILES && typeof p.USE_PROFILES == "object" ? bs(p.USE_PROFILES) : p.USE_PROFILES : !1, oa = p.ALLOW_ARIA_ATTR !== !1, zs = p.ALLOW_DATA_ATTR !== !1, la = p.ALLOW_UNKNOWN_PROTOCOLS || !1, Fs = p.ALLOW_SELF_CLOSE_IN_ATTR !== !1, St = p.SAFE_FOR_TEMPLATES || !1, rn = p.SAFE_FOR_XML !== !1, sn = p.WHOLE_DOCUMENT || !1, Mn = p.RETURN_DOM || !1, Xr = p.RETURN_DOM_FRAGMENT || !1, $s = p.RETURN_TRUSTED_TYPE || !1, Hs = p.FORCE_BODY || !1, aa = p.SANITIZE_DOM !== !1, ca = p.SANITIZE_NAMED_PROPS || !1, Vs = p.KEEP_CONTENT !== !1, Ws = p.IN_PLACE || !1, ia = lS(p.ALLOWED_URI_REGEXP) ? p.ALLOWED_URI_REGEXP : Ou, On = typeof p.NAMESPACE == "string" ? p.NAMESPACE : nt, js = Po(p, "MATHML_TEXT_INTEGRATION_POINTS", bh), Ks = Po(p, "HTML_INTEGRATION_POINTS", kh);
    const k = Po(p, "CUSTOM_ELEMENT_HANDLING", Sh);
    if (ot = Ft(null), Ie(k, "tagNameCheck") && ya(k.tagNameCheck) && (ot.tagNameCheck = k.tagNameCheck), Ie(k, "attributeNameCheck") && ya(k.attributeNameCheck) && (ot.attributeNameCheck = k.attributeNameCheck), Ie(k, "allowCustomizedBuiltInElements") && typeof k.allowCustomizedBuiltInElements == "boolean" && (ot.allowCustomizedBuiltInElements = k.allowCustomizedBuiltInElements), se(ot), St && (zs = !1), Xr && (Mn = !0), vn && ((Ie(p, "ALLOWED_TAGS") || Ie(p, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), ne = j({}, Tu), re = Ft(null), vn.html === !0 && (j(ne, Cu), j(re, Eu)), vn.svg === !0 && (j(ne, No), j(re, Do), j(re, xi)), vn.svgFilters === !0 && (j(ne, Ro), j(re, Do), j(re, xi)), vn.mathMl === !0 && (j(ne, Lo), j(re, Au), j(re, xi))), Dt.tagCheck = null, Dt.attributeCheck = null, Ie(p, "ADD_TAGS") && (typeof p.ADD_TAGS == "function" ? Dt.tagCheck = p.ADD_TAGS : Wn(p.ADD_TAGS) && (ne === Bs && (ne = pr(ne)), j(ne, p.ADD_TAGS, oe))), Ie(p, "ADD_ATTR") && (typeof p.ADD_ATTR == "function" ? Dt.attributeCheck = p.ADD_ATTR : Wn(p.ADD_ATTR) && (re === _s && (re = pr(re)), j(re, p.ADD_ATTR, oe))), Ie(p, "ADD_FORBID_CONTENTS") && Wn(p.ADD_FORBID_CONTENTS) && (ln === da && (ln = pr(ln)), j(ln, p.ADD_FORBID_CONTENTS, oe)), Vs && (ne["#text"] = !0), sn && j(ne, [
      "html",
      "head",
      "body"
    ]), ne.table && (ne.tbody = !0, delete Qn.tbody), p.TRUSTED_TYPES_POLICY) {
      if (typeof p.TRUSTED_TYPES_POLICY.createHTML != "function") throw ut('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof p.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ut('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const S = ee;
      ee = p.TRUSTED_TYPES_POLICY;
      try {
        Fe = ge("");
      } catch (w) {
        throw ee = S, w;
      }
    } else p.TRUSTED_TYPES_POLICY === null ? (ee = void 0, Fe = "") : (ee === void 0 && (ee = ih()), ee && typeof Fe == "string" && (Fe = ge("")));
    Zn = ke(p);
  }, ba = j({}, [
    ...No,
    ...Ro,
    ...aS
  ]), ka = j({}, [...Lo, ...cS]), Eh = function(p, k, S) {
    return k === nt ? p === "svg" : k === Qr ? p === "svg" && (S === "annotation-xml" || js[S]) : !!ba[p];
  }, Ah = function(p, k, S) {
    return k === nt ? p === "math" : k === Zr ? p === "math" && Ks[S] : !!ka[p];
  }, Mh = function(p, k, S) {
    return k === Zr && !Ks[S] || k === Qr && !js[S] ? !1 : !ka[p] && (wh[p] || !ba[p]);
  }, vh = function(p) {
    const k = et(p), S = Ot(U(p)), w = E(p);
    let N = On, B = "template";
    return w && v(w) === X.element && (N = et(w), B = Ot(U(w))), ga[k] ? k === Zr ? Eh(S, N, B) : k === Qr ? Ah(S, N, B) : k === nt ? Mh(S, N, B) : Nn === "application/xhtml+xml" : !1;
  }, It = function(p) {
    or(e.removed, { element: p }), Ca(p);
    try {
      E(p).removeChild(p);
    } catch {
      if (h(p), !E(p)) throw ut("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Sa = function(p, k, S) {
    try {
      g(p, k);
    } catch {
      try {
        p.removeAttribute(S);
      } catch {
      }
    }
  }, Oh = function(p) {
    er(p);
    const k = b(p);
    k && He(bu(k), (S) => {
      try {
        m(p, S);
      } catch {
      }
    }), v(p) === X.element && qs(p, !1);
  }, Rn = function(p, k, S) {
    if (!S) try {
      S = k.getAttributeNode(p);
    } catch {
      S = null;
    }
    if (or(e.removed, {
      attribute: S || null,
      from: k
    }), S) Sa(k, S, p);
    else try {
      k.removeAttribute(p);
    } catch {
    }
    if (p === "is")
      if (Mn || Xr) try {
        It(k);
      } catch {
      }
      else try {
        k.setAttribute(p, "");
      } catch {
      }
  }, qs = function(p, k) {
    const S = L(p);
    if (S)
      for (let w = S.length - 1; w >= 0; --w) {
        const N = S[w], B = N && N.name;
        typeof B == "string" && !(k && re[oe(B)]) && Sa(p, N, B);
      }
  }, Gs = function(p, k) {
    let S = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const w = [p];
    for (; w.length > 0; ) {
      const N = w.pop();
      if (k(N) === !1) continue;
      if (S && v(N) === X.element) {
        const z = C(N);
        Ln(z) && w.push(z);
      }
      const B = b(N);
      if (B) for (let z = B.length - 1; z >= 0; --z) w.push(B[z]);
    }
  }, er = function(p) {
    Gs(p, (k) => {
      v(k) === X.element && qs(k, !0);
    });
  }, Js = function(p) {
    const k = [];
    return Gs(p, (S) => {
      k.push(S);
    }, !0), k;
  }, Nh = function(p) {
    let k = null;
    return u && He(p, (S) => {
      v(S) === X.element && oe(U(S)) === "selectedcontent" && (k = k || new u(() => {
      }), k.observe(S, { childList: !0 }));
    }), k;
  }, Rh = function(p) {
    He(p.takeRecords(), (k) => {
      He(k.addedNodes, er), He(k.removedNodes, er);
    }), p.disconnect();
  }, Lh = function(p, k) {
    const S = Ao();
    He(Js(p), (w) => {
      v(w) === X.element && Mo(S, w);
    }), He(k, (w) => {
      v(w) === X.element && !lr(S, w) && qs(w, !0);
    });
  }, wa = function(p, k) {
    let S = !1;
    return He(e.removed, (w) => {
      w.element && (S = S || w.element === p, er(w.element));
    }), Lh(p, k), S;
  }, Ys = function(p, k) {
    Oh(p), wa(p, k);
  }, xa = 8, Dh = function(p, k) {
    const S = wt;
    let w = null;
    const N = () => (w || (w = Ao(), He(k, (B) => {
      Mo(w, B);
    })), w);
    for (let B = 0; ; B++) {
      const z = Js(p), Y = [p];
      let xt = !1;
      if (He(z, (at) => {
        v(at) === X.documentFragment ? or(Y, at) : !xt && !lr(S, at) && (xt = lr(N(), at));
      }), !xt) return;
      if (B >= xa) throw ut("the tree kept changing during in-place sanitization; refusing to return it");
      He(Y, (at, ct) => {
        Ih(at, ct > 0, p, N());
      });
    }
  }, Ih = function(p, k, S, w) {
    const N = ni(p);
    let B;
    for (; B = N.nextNode(); )
      !lr(w, B) || lr(wt, B) || (k && lt(de.uponSanitizeShadowNode, B, null), Zs(B, S));
  }, Ph = function(p) {
    if (!wt) return;
    Mo(wt, p);
    const k = ku(on, p);
    if (k !== void 0) {
      if (k >= xa) throw ut("the tree kept changing during in-place sanitization; refusing to return it");
      Su(on, p, k + 1);
    }
  }, Ca = function(p) {
    wt && (Xk(wt, p), ku(on, p) === void 0 && Su(on, p, 0));
  }, Ta = function(p, k) {
    return rn ? p === "patchsrc" ? !0 : p === "for" && k !== "label" && k !== "output" : !1;
  }, Bh = function(p) {
    rn && Gs(p, (k) => {
      const S = v(k);
      if (S === X.processingInstruction || S === X.comment && fe(SS, k.data)) {
        try {
          h(k);
        } catch {
        }
        return !1;
      }
      if (S === X.element) {
        const w = k, N = oe(U(k));
        try {
          w.hasAttribute && w.hasAttribute("patchsrc") && w.removeAttribute("patchsrc"), w.hasAttribute && w.hasAttribute("for") && Ta("for", N) && w.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Ea = function(p) {
    let k = null, S = null;
    if (Hs) p = "<remove></remove>" + p;
    else {
      const B = Zk(p, TS);
      S = B && B[0];
    }
    Nn === "application/xhtml+xml" && On === nt && (p = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + p + "</body></html>");
    const w = ee ? ge(p) : p;
    if (On === nt) try {
      k = new c().parseFromString(w, Nn);
    } catch {
    }
    if (!k || !k.documentElement) {
      k = Ps.createDocument(On, "template", null);
      try {
        k.documentElement.innerHTML = Us ? Fe : w;
      } catch {
      }
    }
    const N = k.body || k.documentElement;
    return p && S && N.insertBefore(t.createTextNode(S), N.childNodes[0] || null), On === nt ? lh.call(k, sn ? "html" : "body")[0] : sn ? k.documentElement : N;
  }, ni = function(p) {
    let k = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const S = K ? K(p) : p.ownerDocument;
    return sh.call(S || p, p, (k ? 0 : a.SHOW_ELEMENT) | a.SHOW_COMMENT | a.SHOW_TEXT | a.SHOW_PROCESSING_INSTRUCTION | a.SHOW_CDATA_SECTION, null);
  }, ri = function(p) {
    return p = ar(p, ch, " "), p = ar(p, uh, " "), p = ar(p, dh, " "), p;
  }, Xs = function(p) {
    var k;
    Qs(p);
    const S = (k = p.querySelectorAll) === null || k === void 0 ? void 0 : k.call(p, "template");
    S && He(S, (w) => {
      Ln(w.content) && Xs(w.content);
    });
  }, _h = "table,tbody,thead,tfoot,tr,colgroup", zh = j({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Fh = function(p) {
    var k;
    if (Nn === "application/xhtml+xml") return;
    const S = (k = p.querySelectorAll) === null || k === void 0 ? void 0 : k.call(p, _h);
    !S || S.length === 0 || He(S, (w) => {
      He(bu(b(w)), (N) => {
        const B = v(N);
        if (!(B === X.text ? fe(hS, N.data) : B === X.element && !zh[Ot(U(N))])) return;
        let z = w;
        for (; z && Ot(U(z)) !== "table"; ) z = z === p ? null : E(z);
        const Y = z && z !== p ? E(z) : null;
        if (Y) try {
          Y.insertBefore(N, z);
        } catch {
        }
      });
    });
  }, Qs = function(p) {
    Fh(p), p.normalize();
    const k = ni(p, !0);
    let S = null, w = k.nextNode();
    for (; w; ) {
      let N = w.data;
      if (fe(vu, N) && (N = ar(N, vu, ""), w.data = N), fe(Mu, N) && (N = ri(N), w.data = N), N && v(w) === X.text) {
        if (S) {
          const B = S.data, z = B[B.length - 1] + N[0];
          fe(Mu, z) && (S.data = ri(B + N[0]));
        }
        S = w;
      }
      w = k.nextNode();
    }
  }, ii = function(p) {
    const k = V ? V(p) : null;
    return typeof k != "string" || oe(k) !== "form" ? !1 : typeof p.nodeName != "string" || typeof p.textContent != "string" || typeof p.removeChild != "function" || p.attributes !== L(p) || typeof p.removeAttribute != "function" || typeof p.removeAttributeNode != "function" || typeof p.getAttributeNode != "function" || typeof p.setAttribute != "function" || typeof p.namespaceURI != "string" || typeof p.insertBefore != "function" || typeof p.hasChildNodes != "function" || p.nodeType !== I(p) || p.childNodes !== b(p);
  }, Aa = function(p) {
    if (!I || typeof p != "object" || p === null) return null;
    try {
      const k = I(p);
      return typeof k == "number" ? k : null;
    } catch {
      return null;
    }
  }, Ln = function(p) {
    return Aa(p) === X.documentFragment;
  }, tr = function(p) {
    return Aa(p) !== null;
  };
  function lt(M, p, k) {
    M.length !== 0 && He(M, (S) => {
      S.call(e, p, k, Zn);
    });
  }
  const Hh = function(p, k) {
    const S = !!MS[k], w = !!ES[k];
    return !S && !w && !AS[k] || et(p) !== nt ? !1 : S ? p.hasChildNodes() : tr(p.firstElementChild) ? !0 : w && typeof p.textContent == "string" && fe(Io, p.textContent);
  }, $h = function(p, k, S, w) {
    return !!(rn && S === X.element && !(k === "body" && E(p) === w) && p.hasChildNodes() && !tr(p.firstElementChild) && fe(Io, p.textContent) && fe(Io, p.innerHTML) || rn && S === X.element && Hh(p, k) || S === X.processingInstruction || rn && S === X.comment && fe(wS, p.data));
  }, si = function(p, k) {
    if (p instanceof RegExp) return fe(p, k);
    if (p instanceof Function) {
      for (var S = arguments.length, w = new Array(S > 2 ? S - 2 : 0), N = 2; N < S; N++) w[N - 2] = arguments[N];
      return !!p(k, ...w);
    }
    return !1;
  }, Vh = function(p, k, S) {
    if (!Qn[k] && Oa(k) && si(ot.tagNameCheck, k)) return !1;
    if (Vs && !ln[k] && !ln[Ot(k)]) {
      const w = E(p), N = b(p);
      if (N && w && p !== S) {
        const B = N.length;
        for (let z = B - 1; z >= 0; --z) w.insertBefore(N[z], y(p));
      }
    }
    return It(p), !0;
  }, Ma = function(p, k, S, w) {
    return p.length === 0 ? k : k === S || k === w ? pr(k) : k;
  }, nr = function(p, k) {
    return p === k || E(p) !== null ? !1 : (Ws && er(p), Ca(p), !0);
  }, Wh = function(p, k) {
    if (Ph(p), lt(de.beforeSanitizeElements, p, null), nr(p, k)) return !0;
    if (ii(p))
      return It(p), !0;
    const S = oe(U(p)), w = v(p);
    if (ne = Ma(de.uponSanitizeElement, ne, Bs, Jr), lt(de.uponSanitizeElement, p, {
      tagName: S,
      allowedTags: ne
    }), nr(p, k)) return !0;
    if ($h(p, S, w, k))
      return It(p), !0;
    if ((Qn[S] || !(Dt.tagCheck instanceof Function && Dt.tagCheck(S)) && !ne[S]) && Vh(p, S, k)) return !0;
    if (w === X.element && !vh(p) || (S === "noscript" || S === "noembed" || S === "noframes") && fe(xS, p.innerHTML))
      return It(p), !0;
    if (St && w === X.text) {
      const N = p.textContent, B = ri(N);
      N !== B && (or(e.removed, { element: p.cloneNode() }), p.textContent = B);
    }
    return lt(de.afterSanitizeElements, p, null), nr(p, k);
  }, va = function(p, k, S) {
    if (sa[k] || Ta(k, p) || aa && (k === "id" || k === "name") && (S in t || S in Th)) return !1;
    const w = re[k] || Dt.attributeCheck instanceof Function && Dt.attributeCheck(k, p);
    if (zs && fe(fh, k) || oa && fe(hh, k)) return !0;
    if (!w) return Oa(p) && si(ot.tagNameCheck, p) && si(ot.attributeNameCheck, k, p) || k === "is" && ot.allowCustomizedBuiltInElements && si(ot.tagNameCheck, S);
    if (pa[k]) return !0;
    const N = ar(S, mh, "");
    return fe(ia, N) || (k === "src" || k === "xlink:href" || k === "href") && p !== "script" && Oo(S, "data:") === 0 && fa[p] || la && !fe(ph, N) ? !0 : !S;
  }, Uh = j({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Oa = function(p) {
    return !Uh[Ot(p)] && fe(gh, p);
  }, jh = function(p, k, S, w) {
    if (ee && typeof d == "object" && typeof d.getAttributeType == "function" && !S) switch (d.getAttributeType(p, k)) {
      case "TrustedHTML":
        return ge(w);
      case "TrustedScriptURL":
        return nn(w);
    }
    return w;
  }, Kh = function(p, k, S, w) {
    try {
      return S ? p.setAttributeNS(S, k, w) : p.setAttribute(k, w), ii(p) ? (It(p), !1) : !0;
    } catch {
      return Rn(k, p), !1;
    }
  }, Na = function(p, k) {
    return rn && fe(CS, k) ? !0 : Ot(p) === "attributename" && Oo(k, "href") !== -1;
  }, qh = function(p, k) {
    if (lt(de.beforeSanitizeAttributes, p, null), nr(p, k)) return;
    const S = An(p);
    if (!S || ii(p)) return;
    re = Ma(de.uponSanitizeAttribute, re, _s, Yr);
    const w = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: re,
      forceKeepAttr: void 0
    };
    let N = S.length;
    const B = oe(U(p));
    for (; N--; ) {
      const z = S[N];
      if (!z) continue;
      const Y = z.name, xt = z.namespaceURI, at = z.value, ct = oe(Y), an = at;
      let xe = Y === "value" ? an : eS(an), Le = !1;
      if (w.attrName = ct, w.attrValue = xe, w.keepAttr = !0, w.forceKeepAttr = void 0, lt(de.uponSanitizeAttribute, p, w), xe = w.attrValue, ca && (ct === "id" || ct === "name") && Oo(xe, ua) !== 0 && (Rn(Y, p, z), xe = ua + xe, Le = !0), Na(Y, xe)) {
        Rn(Y, p, z);
        continue;
      }
      if (!w.forceKeepAttr) {
        if (!w.keepAttr) {
          Rn(Y, p, z);
          continue;
        }
        if (!Fs && fe(Nu, xe)) {
          Rn(Y, p, z);
          continue;
        }
        if (St && (xe = ri(xe)), !va(B, ct, xe)) {
          Rn(Y, p, z);
          continue;
        }
        xe = jh(B, ct, xt, xe), xe !== an && Kh(p, Y, xt, xe) && Le && yu(e.removed);
      }
    }
    lt(de.afterSanitizeAttributes, p, null), nr(p, k);
  }, Zs = function(p, k) {
    Wh(p, k), qh(p, k), Ln(p.content) && eo(p.content);
  }, eo = function(p) {
    let k = null;
    const S = ni(p);
    for (lt(de.beforeSanitizeShadowDOM, p, null); k = S.nextNode(); )
      if (lt(de.uponSanitizeShadowNode, k, null), Zs(k, p), v(k) === X.element) {
        const w = C(k);
        Ln(w) && (to(w), eo(w));
      }
    St && Qs(p), lt(de.afterSanitizeShadowDOM, p, null);
  }, to = function(p) {
    const k = [{
      node: p,
      shadow: null
    }];
    for (; k.length > 0; ) {
      const S = k.pop();
      if (S.shadow) {
        eo(S.shadow);
        continue;
      }
      const w = S.node, N = v(w) === X.element, B = b(w);
      if (B) for (let z = B.length - 1; z >= 0; --z) k.push({
        node: B[z],
        shadow: null
      });
      if (N) {
        const z = V ? V(w) : null;
        if (typeof z == "string" && oe(z) === "template") {
          const Y = w.content;
          Ln(Y) && k.push({
            node: Y,
            shadow: null
          });
        }
      }
      if (N) {
        const z = C(w);
        Ln(z) && k.push({
          node: null,
          shadow: z
        }, {
          node: z,
          shadow: null
        });
      }
    }
  }, Gh = function(p) {
    let k = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, S = null, w = null, N = null, B = null;
    if (Us = !p, Us && (p = "<!-->"), typeof p != "string" && !tr(p) && (p = sS(p), typeof p != "string"))
      throw ut("dirty is not a string, aborting");
    if (!e.isSupported) return p;
    Gr ? (ne = Jr, re = Yr) : ti(k), ei = Zn, e.removed = [];
    const z = Ws && typeof p != "string" && tr(p);
    let Y = [];
    const xt = wt, at = on;
    if (z) {
      Bh(p), Y = Js(p);
      const Le = U(p);
      if (typeof Le == "string") {
        const rr = oe(Le);
        if (!ne[rr] || Qn[rr])
          throw Ys(p, Y), ut("root node is forbidden and cannot be sanitized in-place");
      }
      if (ii(p))
        throw Ys(p, Y), ut("root node is clobbered and cannot be sanitized in-place");
      wt = Ao(), on = Qk();
    } else if (tr(p)) {
      S = Ea("<!---->");
      const Le = S.ownerDocument;
      w = Le.importNode(p, !0);
      const rr = w.nodeType === X.element && et(w) === nt;
      rr && Le.body && w.nodeName === "BODY" ? (Le.documentElement.replaceChild(w, Le.body), S = w) : rr && w.nodeName === "HTML" ? (Le.replaceChild(w, Le.documentElement), S = w) : S.appendChild(w), to(S);
    } else {
      if (!Mn && !St && !sn && p.indexOf("<") === -1) return tt(p);
      if (S = Ea(p), !S) return Mn ? null : $s ? Fe : "";
    }
    S && Hs && It(S.firstChild);
    const ct = z ? p : S;
    let an = null;
    try {
      z && (an = Nh(Y), to(p));
      const Le = ni(ct);
      for (; N = Le.nextNode(); ) Zs(N, ct);
      z && Dh(p, Y);
    } catch (Le) {
      throw z && Ys(p, Y), Le;
    } finally {
      an && Rh(an), wt = xt, on = at;
    }
    if (z) {
      if (wa(p, Y)) throw ut("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return St && Xs(p), p;
    }
    if (Mn) {
      if (St && Xs(S), Xr)
        for (B = oh.call(S.ownerDocument); S.firstChild; ) B.appendChild(S.firstChild);
      else B = S;
      return (re.shadowroot || re.shadowrootmode) && (B = ah.call(r, B, !0)), B;
    }
    St && Qs(S);
    let xe = sn ? S.outerHTML : S.innerHTML;
    return sn && ne["!doctype"] && S.ownerDocument && S.ownerDocument.doctype && S.ownerDocument.doctype.name && fe(bS, S.ownerDocument.doctype.name) && (xe = "<!DOCTYPE " + S.ownerDocument.doctype.name + `>
` + xe), tt(xe);
  };
  return e.sanitize = function(M) {
    let p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const k = ei, S = ne, w = re, N = e.removed;
    ei = null;
    try {
      return Gh(M, p);
    } finally {
      ei = k, k && (Gr || ti(k), ne = S, re = w, e.removed = N);
    }
  }, e.setConfig = function() {
    let M = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ti(M), Gr = !0, Jr = ne, Yr = re;
  }, e.clearConfig = function() {
    Zn = null, Gr = !1, Jr = null, Yr = null, ee = qe, Fe = "";
  }, e.isValidAttribute = function(M, p, k) {
    Zn || ti({});
    const S = oe(M), w = oe(p);
    return typeof k == "string" && (Na(p, k) || !Fs && fe(Nu, k)) ? !1 : va(S, w, k);
  }, e.addHook = function(M, p) {
    typeof p == "function" && Ie(de, M) && or(de[M], p);
  }, e.removeHook = function(M, p) {
    if (Ie(de, M)) {
      if (p !== void 0) {
        const k = Jk(de[M], p);
        return k === -1 ? void 0 : Yk(de[M], k, 1)[0];
      }
      return yu(de[M]);
    }
  }, e.removeHooks = function(M) {
    Ie(de, M) && (de[M] = []);
  }, e.removeAllHooks = function() {
    de = Ru();
  }, e;
}
var nh = th();
const NS = /^https:\/\/(?:www\.)?(?:youtube\.com|youtube-nocookie\.com)\/embed\/[a-zA-Z0-9_-]+/;
let Lu = !1;
function RS() {
  Lu || (Lu = !0, nh.addHook("uponSanitizeElement", (n, e) => {
    if (e.tagName === "iframe") {
      const t = n.getAttribute("src") || "";
      NS.test(t) || n.parentNode && n.parentNode.removeChild(n);
    }
  }));
}
const LS = {
  ALLOWED_TAGS: [
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "strike",
    "del",
    "sub",
    "sup",
    "mark",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "ul",
    "ol",
    "li",
    "blockquote",
    "pre",
    "code",
    "hr",
    "a",
    "img",
    "iframe",
    "table",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "th",
    "td",
    "span",
    "div"
  ],
  ALLOWED_ATTR: [
    "href",
    "target",
    "rel",
    "title",
    "src",
    "alt",
    "width",
    "height",
    "frameborder",
    "allowfullscreen",
    "allow",
    "style",
    "class",
    "colspan",
    "rowspan",
    "align",
    "data-youtube-video"
  ],
  ALLOW_DATA_ATTR: !1,
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|\/(?!\/))/i,
  FORBID_TAGS: ["script", "object", "embed", "form", "input", "button", "svg", "math"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur"]
};
function mr(n) {
  return typeof n != "string" ? "" : (RS(), nh.sanitize(n, LS));
}
const DS = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)/i;
function rh({ title: n, bodyHtml: e, footerHtml: t, maxWidth: r = "460px" }) {
  const i = document.createElement("div");
  i.className = "dimasfm-overlay", i.innerHTML = `
    <div class="dimasfm-modal dimasmce-dialog" style="max-width:${r};height:auto;max-height:90vh;" role="dialog" aria-modal="true">
      <div class="dimasfm-header">
        <div class="dimasfm-title"><strong>${n}</strong></div>
        <button type="button" class="dimasfm-close" data-el="close" title="Tutup">&times;</button>
      </div>
      <div class="dimasfm-body">${e}</div>
      <div class="dimasfm-footer">${t}</div>
    </div>
  `, document.body.appendChild(i);
  const s = () => {
    document.removeEventListener("keydown", o), i.remove();
  }, o = (l) => {
    l.key === "Escape" && s();
  };
  return document.addEventListener("keydown", o), i.querySelector('[data-el="close"]').addEventListener("click", s), i.addEventListener("click", (l) => {
    l.target === i && s();
  }), { overlay: i, close: s, q: (l) => i.querySelector(`[data-el="${l}"]`) };
}
function IS(n) {
  const { editor: e } = n, t = e.getAttributes("link") || {}, r = e.isActive("link"), { from: i, to: s } = e.state.selection, o = e.state.doc.textBetween(i, s, " "), { close: l, q: a } = rh({
    title: r ? "Ubah Link" : "Sisipkan Link",
    bodyHtml: `
      <div class="dimasmce-field">
        <label>URL Tujuan</label>
        <input type="url" class="dimasmce-input" data-el="url" placeholder="https://contoh.go.id atau /halaman/profil" value="${Du(t.href || "")}">
        <div class="dimasmce-err" data-el="err"></div>
      </div>
      <div class="dimasmce-field">
        <label>Teks Tampilan</label>
        <input type="text" class="dimasmce-input" data-el="text" placeholder="Teks yang dapat diklik (opsional)" value="${Du(o)}">
      </div>
      <label class="dimasmce-check">
        <input type="checkbox" data-el="blank" ${t.target === "_blank" ? "checked" : ""}>
        <span>Buka di tab baru (<code>target="_blank"</code>)</span>
      </label>
    `,
    footerHtml: `
      <div>
        ${r ? '<button type="button" class="dimasfm-btn dimasfm-btn-danger" data-el="remove">Hapus Link</button>' : ""}
      </div>
      <div class="dimasfm-footer-actions">
        <button type="button" class="dimasfm-btn" data-el="cancel">Batal</button>
        <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="save">Simpan Link</button>
      </div>
    `
  }), c = a("url"), u = a("text"), d = a("blank"), f = a("err");
  a("cancel").addEventListener("click", l);
  const h = a("remove");
  h && h.addEventListener("click", () => {
    e.chain().focus().extendMarkRange("link").unsetLink().run(), l();
  });
  const m = () => {
    const g = c.value.trim();
    if (!g) {
      f.textContent = "URL tidak boleh kosong.", c.focus();
      return;
    }
    if (!Ur(g)) {
      f.textContent = "URL ditolak demi keamanan. Gunakan https://, http://, mailto:, tel:, atau /path.", c.focus();
      return;
    }
    const y = {
      href: g,
      target: d.checked ? "_blank" : null,
      rel: d.checked ? "noopener noreferrer" : null
    }, b = u.value.trim();
    !o && b ? e.chain().focus().insertContent({
      type: "text",
      text: b,
      marks: [{ type: "link", attrs: y }]
    }).run() : b && b !== o ? e.chain().focus().deleteSelection().insertContent({
      type: "text",
      text: b,
      marks: [{ type: "link", attrs: y }]
    }).run() : e.chain().focus().extendMarkRange("link").setLink(y).run(), n.sync(), l();
  };
  a("save").addEventListener("click", m), c.addEventListener("keydown", (g) => {
    g.key === "Enter" && (g.preventDefault(), m());
  }), u.addEventListener("keydown", (g) => {
    g.key === "Enter" && (g.preventDefault(), m());
  }), setTimeout(() => c.focus(), 20);
}
function PS(n) {
  const { editor: e } = n, { close: t, q: r } = rh({
    title: "Embed Video YouTube",
    bodyHtml: `
      <div class="dimasmce-field">
        <label>URL Video YouTube</label>
        <input type="url" class="dimasmce-input" data-el="url" placeholder="https://www.youtube.com/watch?v=... atau https://youtu.be/...">
        <div class="dimasmce-err" data-el="err"></div>
      </div>
      <div class="dimasmce-field">
        <label>Ukuran Pemutar</label>
        <select class="dimasmce-input" data-el="size">
          <option value="640x360" selected>Standar (640 &times; 360)</option>
          <option value="800x450">Besar (800 &times; 450)</option>
          <option value="480x270">Ringkas (480 &times; 270)</option>
        </select>
      </div>
    `,
    footerHtml: `
      <div></div>
      <div class="dimasfm-footer-actions">
        <button type="button" class="dimasfm-btn" data-el="cancel">Batal</button>
        <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="save">Sisipkan Video</button>
      </div>
    `
  }), i = r("url"), s = r("size"), o = r("err");
  r("cancel").addEventListener("click", t);
  const l = () => {
    const a = i.value.trim();
    if (!DS.test(a)) {
      o.textContent = "Masukkan URL YouTube resmi (youtube.com/watch?v=... atau youtu.be/...).", i.focus();
      return;
    }
    const [c, u] = s.value.split("x").map((d) => parseInt(d, 10));
    e.commands.setYoutubeVideo({ src: a, width: c, height: u }), n.sync(), t();
  };
  r("save").addEventListener("click", l), i.addEventListener("keydown", (a) => {
    a.key === "Enter" && (a.preventDefault(), l());
  }), setTimeout(() => i.focus(), 20);
}
function Du(n) {
  return String(n || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const BS = /^(?:(?:https?|mailto|tel):|\/(?!\/))/i;
function Ur(n) {
  return !n || typeof n != "string" ? !1 : BS.test(n.trim());
}
const De = {
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>',
  alignLeft: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/></svg>',
  alignCenter: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  alignRight: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/></svg>',
  alignJustify: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  bulletList: '<svg viewBox="0 0 24 24"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/></svg>',
  orderedList: '<svg viewBox="0 0 24 24"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
  video: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
  table: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
  code: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  preview: '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  fullscreen: '<svg viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>'
};
function _S(n) {
  const { toolbarEl: e, editor: t } = n;
  e.innerHTML = "";
  const r = [], i = (m, g, y, b = null, E = !1) => {
    const C = document.createElement("button");
    return C.type = "button", C.className = "dimasmce-btn", C.title = g, E ? C.innerHTML = m : C.textContent = m, C.addEventListener("click", y), e.appendChild(C), r.push({ btn: C, isActive: b }), C;
  }, s = () => {
    const m = document.createElement("span");
    m.className = "dimasmce-sep", e.appendChild(m);
  }, o = (m, g, y) => {
    const b = document.createElement("select");
    return b.className = "dimasmce-select", b.title = m, g.forEach((E) => {
      const C = document.createElement("option");
      C.value = E.value, C.textContent = E.label, b.appendChild(C);
    }), b.addEventListener("change", () => y(b.value)), e.appendChild(b), b;
  };
  i(De.undo, "Undo (Ctrl+Z)", () => t.chain().focus().undo().run(), null, !0), i(De.redo, "Redo (Ctrl+Y)", () => t.chain().focus().redo().run(), null, !0), s();
  const l = o("Format Blok", [
    { value: "p", label: "Paragraph" },
    { value: "h1", label: "Heading 1" },
    { value: "h2", label: "Heading 2" },
    { value: "h3", label: "Heading 3" },
    { value: "h4", label: "Heading 4" },
    { value: "blockquote", label: "Quote" },
    { value: "codeBlock", label: "Code Block" }
  ], (m) => {
    m === "p" ? t.chain().focus().setParagraph().run() : m === "blockquote" ? t.chain().focus().toggleBlockquote().run() : m === "codeBlock" ? t.chain().focus().toggleCodeBlock().run() : m.startsWith("h") && t.chain().focus().toggleHeading({ level: parseInt(m.slice(1), 10) }).run();
  }), a = o("Jenis Huruf", [
    { value: "", label: "Font Default" },
    { value: "Arial, sans-serif", label: "Arial" },
    { value: "Georgia, serif", label: "Georgia" },
    { value: '"Times New Roman", serif', label: "Times New Roman" },
    { value: "Verdana, sans-serif", label: "Verdana" },
    { value: "monospace", label: "Monospace" }
  ], (m) => {
    m ? t.chain().focus().setFontFamily(m).run() : t.chain().focus().unsetFontFamily().run();
  }), c = o("Ukuran Huruf", [
    { value: "", label: "Ukuran" },
    { value: "12px", label: "12px" },
    { value: "14px", label: "14px" },
    { value: "16px", label: "16px" },
    { value: "18px", label: "18px" },
    { value: "20px", label: "20px" },
    { value: "24px", label: "24px" },
    { value: "32px", label: "32px" }
  ], (m) => {
    m ? t.chain().focus().setFontSize(m).run() : t.chain().focus().unsetFontSize().run();
  });
  s(), i("B", "Bold (Ctrl+B)", () => t.chain().focus().toggleBold().run(), () => t.isActive("bold")), i("I", "Italic (Ctrl+I)", () => t.chain().focus().toggleItalic().run(), () => t.isActive("italic")), i("U", "Underline (Ctrl+U)", () => t.chain().focus().toggleUnderline().run(), () => t.isActive("underline")), i("S", "Strikethrough", () => t.chain().focus().toggleStrike().run(), () => t.isActive("strike")), i("X₂", "Subscript", () => t.chain().focus().toggleSubscript().run(), () => t.isActive("subscript")), i("X²", "Superscript", () => t.chain().focus().toggleSuperscript().run(), () => t.isActive("superscript"));
  const u = document.createElement("label");
  u.className = "dimasmce-color-btn", u.title = "Warna Teks", u.innerHTML = '<span>A</span><input type="color" value="#0f172a">', u.querySelector("input").addEventListener("input", (m) => {
    t.chain().focus().setColor(m.target.value).run();
  }), e.appendChild(u);
  const d = document.createElement("label");
  d.className = "dimasmce-color-btn dimasmce-hl-btn", d.title = "Stabilo / Warna Latar Teks", d.innerHTML = '<span>H</span><input type="color" value="#fef08a">', d.querySelector("input").addEventListener("input", (m) => {
    t.chain().focus().toggleHighlight({ color: m.target.value }).run();
  }), e.appendChild(d), i("Tx", "Hapus Format", () => t.chain().focus().unsetAllMarks().clearNodes().run()), s(), i(De.alignLeft, "Rata Kiri", () => t.chain().focus().setTextAlign("left").run(), () => t.isActive({ textAlign: "left" }), !0), i(De.alignCenter, "Rata Tengah", () => t.chain().focus().setTextAlign("center").run(), () => t.isActive({ textAlign: "center" }), !0), i(De.alignRight, "Rata Kanan", () => t.chain().focus().setTextAlign("right").run(), () => t.isActive({ textAlign: "right" }), !0), i(De.alignJustify, "Rata Kanan-Kiri", () => t.chain().focus().setTextAlign("justify").run(), () => t.isActive({ textAlign: "justify" }), !0), s(), i(De.bulletList, "Bullet List", () => t.chain().focus().toggleBulletList().run(), () => t.isActive("bulletList"), !0), i(De.orderedList, "Numbered List", () => t.chain().focus().toggleOrderedList().run(), () => t.isActive("orderedList"), !0), i("―", "Garis Horizontal", () => t.chain().focus().setHorizontalRule().run()), s(), i(De.link, "Sisipkan/Ubah Link", () => IS(n), () => t.isActive("link"), !0), i(De.image, "Sisipkan Gambar (DimasFM)", () => {
    if (n.options.fileManagerUrl) {
      n.openFileManager("image");
      return;
    }
    const m = window.prompt("Masukkan URL gambar (https:// atau /uploads/...):", "");
    if (!m || !Ur(m)) return;
    const g = window.prompt("Teks alternatif (alt):", "") || "";
    n.insertImage(m.trim(), g);
  }, null, !0), n.options.fileManagerUrl && i(De.file, "Sisipkan Dokumen PDF/Office (DimasFM)", () => {
    n.openFileManager("document");
  }, null, !0), i(De.video, "Embed Video YouTube (Aman)", () => PS(n), null, !0), s(), i(De.table, "Sisipkan Tabel 3x3", () => {
    t.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: !0 }).run();
  }, null, !0), i("+Baris", "Tambah Baris Tabel", () => t.chain().focus().addRowAfter().run()), i("+Kolom", "Tambah Kolom Tabel", () => t.chain().focus().addColumnAfter().run()), i("×Tabel", "Hapus Tabel", () => t.chain().focus().deleteTable().run()), s(), i(De.preview, "Pratinjau Artikel", () => n.openPreview(), null, !0);
  const f = i(De.code, "Mode Sumber HTML (Bersih)", () => {
    n.toggleSourceView(), f.classList.toggle("is-active", n.isSourceMode);
  }, null, !0), h = i(De.fullscreen, "Layar Penuh (Fullscreen)", () => {
    n.toggleFullscreen(), h.classList.toggle("is-active", n.isFullscreen);
  }, null, !0);
  return function() {
    t.isActive("heading", { level: 1 }) ? l.value = "h1" : t.isActive("heading", { level: 2 }) ? l.value = "h2" : t.isActive("heading", { level: 3 }) ? l.value = "h3" : t.isActive("heading", { level: 4 }) ? l.value = "h4" : t.isActive("blockquote") ? l.value = "blockquote" : t.isActive("codeBlock") ? l.value = "codeBlock" : l.value = "p";
    const g = t.getAttributes("textStyle") || {};
    a.value = g.fontFamily || "", c.value = g.fontSize || "", r.forEach(({ btn: y, isActive: b }) => {
      typeof b == "function" && y.classList.toggle("is-active", b());
    });
  };
}
function zS(n, e = "image") {
  const t = (n.options.fileManagerUrl || "").replace(/\/+$/, "");
  if (!t) return;
  const r = {
    dir: "",
    type: e,
    query: "",
    config: {
      ui_mode: "compact",
      root_label: "Media Library",
      can_upload: !1,
      can_mkdir: !1,
      can_delete: !1,
      allowed_types: ["image"],
      max_file_size_kb: 2048,
      csrf_name: n.options.csrfName || "",
      csrf_hash: n.options.csrfHash || ""
    },
    items: [],
    selected: null,
    loading: !1
  }, i = document.createElement("div");
  i.className = "dimasfm-overlay", i.innerHTML = `
    <div class="dimasfm-modal" role="dialog" aria-modal="true" aria-label="D'File Manager">
      <div class="dimasfm-header">
        <div class="dimasfm-title">
          <strong>D'File Manager</strong>
          <span class="dimasfm-mode-badge" data-el="mode-badge">Memuat...</span>
        </div>
        <button type="button" class="dimasfm-close" data-el="close" title="Tutup">&times;</button>
      </div>
      <div class="dimasfm-toolbar">
        <div class="dimasfm-breadcrumb" data-el="breadcrumb"></div>
        <div class="dimasfm-actions">
          <input type="search" class="dimasfm-search" data-el="search" placeholder="Cari file...">
          <button type="button" class="dimasfm-btn" data-el="btn-mkdir" style="display:none;">+ Folder</button>
          <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="btn-upload" style="display:none;">+ Upload</button>
          <input type="file" data-el="file-input" multiple style="display:none;">
        </div>
      </div>
      <div class="dimasfm-body" data-el="dropzone">
        <div class="dimasfm-status" data-el="status"></div>
        <div class="dimasfm-grid" data-el="grid"></div>
      </div>
      <div class="dimasfm-footer">
        <div class="dimasfm-selected-info" data-el="selected-info">Pilih file untuk disisipkan</div>
        <div class="dimasfm-footer-actions">
          <button type="button" class="dimasfm-btn dimasfm-btn-danger" data-el="btn-delete" style="display:none;" disabled>Hapus</button>
          <button type="button" class="dimasfm-btn" data-el="btn-cancel">Batal</button>
          <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="btn-insert" disabled>Sisipkan ke Editor</button>
        </div>
      </div>
    </div>
  `, document.body.appendChild(i);
  const s = (T) => i.querySelector(`[data-el="${T}"]`), o = s("mode-badge"), l = s("breadcrumb"), a = s("search"), c = s("btn-mkdir"), u = s("btn-upload"), d = s("file-input"), f = s("dropzone"), h = s("status"), m = s("grid"), g = s("selected-info"), y = s("btn-delete"), b = s("btn-insert"), E = () => i.remove();
  s("close").addEventListener("click", E), s("btn-cancel").addEventListener("click", E), i.addEventListener("click", (T) => {
    T.target === i && E();
  });
  function C(T, F = !1) {
    h.textContent = T || "", h.className = `dimasfm-status ${F ? "is-error" : ""}`.trim(), h.style.display = T ? "block" : "none";
  }
  function L(T) {
    T && T.csrf_hash && (r.config.csrf_hash = T.csrf_hash, n.options.csrfHash = T.csrf_hash), T && T.csrf_name && (r.config.csrf_name = T.csrf_name, n.options.csrfName = T.csrf_name);
  }
  function I(T = {}) {
    const F = new FormData();
    return r.config.csrf_name && r.config.csrf_hash && F.append(r.config.csrf_name, r.config.csrf_hash), Object.entries(T).forEach(([q, ge]) => F.append(q, ge)), F;
  }
  function V() {
    const T = r.config, F = i.querySelector(".dimasfm-modal");
    F.dataset.mode = T.ui_mode || "compact", o.textContent = `${T.root_label || "Media"} (${T.ui_mode || "compact"})`, u.style.display = T.can_upload ? "inline-flex" : "none", c.style.display = T.can_mkdir && T.ui_mode !== "compact" ? "inline-flex" : "none", y.style.display = T.can_delete && T.ui_mode !== "compact" ? "inline-flex" : "none";
  }
  function K() {
    l.innerHTML = "";
    const T = r.dir ? r.dir.split("/").filter(Boolean) : [], F = (ge, tt) => {
      const nn = document.createElement("button");
      nn.type = "button", nn.className = "dimasfm-crumb", nn.textContent = ge, nn.addEventListener("click", () => {
        r.dir = tt, ee();
      }), l.appendChild(nn);
    };
    F(r.config.root_label || "Root", "");
    let q = "";
    T.forEach((ge) => {
      const tt = document.createElement("span");
      tt.textContent = " / ", l.appendChild(tt), q = q ? `${q}/${ge}` : ge, F(ge, q);
    });
  }
  function v() {
    if (m.innerHTML = "", r.selected = null, ue(), !r.items.length) {
      m.innerHTML = '<div class="dimasfm-empty">Folder ini masih kosong.</div>';
      return;
    }
    r.items.forEach((T) => {
      const F = document.createElement("div");
      if (F.className = `dimasfm-card ${T.is_dir ? "is-dir" : ""}`, T.is_dir)
        F.innerHTML = `
          <div class="dimasfm-thumb dimasfm-folder-icon">📁</div>
          <div class="dimasfm-name" title="${At(T.name)}">${At(T.name)}</div>
        `, F.addEventListener("dblclick", () => {
          r.dir = T.path, ee();
        }), F.addEventListener("click", () => U(T, F));
      else {
        const q = T.is_image && Ur(T.url) ? `<img src="${At(T.url)}" alt="${At(T.name)}" loading="lazy">` : '<div class="dimasfm-file-icon">📄</div>';
        F.innerHTML = `
          <div class="dimasfm-thumb">${q}</div>
          <div class="dimasfm-name" title="${At(T.name)}">${At(T.name)}</div>
          <div class="dimasfm-meta">${At(T.size_human || "")}</div>
        `, F.addEventListener("click", () => U(T, F)), F.addEventListener("dblclick", () => {
          U(T, F), et();
        });
      }
      m.appendChild(F);
    });
  }
  function U(T, F) {
    m.querySelectorAll(".dimasfm-card.is-selected").forEach((q) => q.classList.remove("is-selected")), F.classList.add("is-selected"), r.selected = T, ue();
  }
  function ue() {
    const T = r.selected;
    if (!T) {
      g.textContent = "Pilih file untuk disisipkan", b.disabled = !0, y.disabled = !0;
      return;
    }
    g.textContent = T.is_dir ? `Folder: ${T.name} (klik 2x untuk membuka)` : `${T.name}${T.size_human ? ` (${T.size_human})` : ""}`, b.disabled = !!T.is_dir, y.disabled = !r.config.can_delete;
  }
  function et() {
    const T = r.selected;
    !T || T.is_dir || !Ur(T.url) || (T.is_image ? n.insertImage(T.url, T.name) : (n.editor.chain().focus().insertContent(
      `<a href="${At(T.url)}" target="_blank" rel="noopener noreferrer">${At(T.name)}</a>`
    ).run(), n.sync()), E());
  }
  async function An() {
    C("Memuat konfigurasi DimasFM...");
    try {
      const T = await fetch(`${t}/config`, { credentials: "same-origin" }), F = await T.json();
      if (!T.ok || F.status === !1)
        throw new Error(F.message || "Gagal memuat konfigurasi DimasFM");
      r.config = { ...r.config, ...F.config || F }, L(F), V(), C(""), await ee();
    } catch (T) {
      C(T.message || "Tidak dapat terhubung ke server DimasFM.", !0);
    }
  }
  async function ee() {
    K(), C("Memuat daftar file...");
    try {
      const T = new URLSearchParams({
        dir: r.dir,
        type: r.type,
        q: r.query
      }), F = await fetch(`${t}/list?${T.toString()}`, { credentials: "same-origin" }), q = await F.json();
      if (!F.ok || q.status === !1)
        throw new Error(q.message || "Gagal memuat file");
      L(q), r.items = Array.isArray(q.items) ? q.items : [], C(""), v();
    } catch (T) {
      C(T.message || "Gagal memuat daftar file.", !0);
    }
  }
  async function Fe(T) {
    if (!(!r.config.can_upload || !T || !T.length)) {
      C(`Mengunggah ${T.length} file...`);
      try {
        for (const F of Array.from(T)) {
          const q = I({ dir: r.dir });
          q.append("file", F);
          const ge = await fetch(`${t}/upload`, {
            method: "POST",
            body: q,
            credentials: "same-origin"
          }), tt = await ge.json();
          if (L(tt), !ge.ok || tt.status === !1)
            throw new Error(tt.message || `Gagal mengunggah ${F.name}`);
        }
        C(""), await ee();
      } catch (F) {
        C(F.message || "Upload gagal.", !0);
      } finally {
        d.value = "";
      }
    }
  }
  b.addEventListener("click", et), u.addEventListener("click", () => d.click()), d.addEventListener("change", () => Fe(d.files)), f.addEventListener("dragover", (T) => {
    r.config.can_upload && (T.preventDefault(), f.classList.add("is-dragover"));
  }), f.addEventListener("dragleave", () => f.classList.remove("is-dragover")), f.addEventListener("drop", (T) => {
    r.config.can_upload && (T.preventDefault(), f.classList.remove("is-dragover"), Fe(T.dataTransfer.files));
  }), c.addEventListener("click", async () => {
    const T = window.prompt("Nama folder baru (huruf, angka, - atau _):");
    if (!(!T || !T.trim())) {
      C("Membuat folder...");
      try {
        const F = I({ dir: r.dir, name: T.trim() }), q = await fetch(`${t}/mkdir`, { method: "POST", body: F, credentials: "same-origin" }), ge = await q.json();
        if (L(ge), !q.ok || ge.status === !1) throw new Error(ge.message || "Gagal membuat folder");
        C(""), await ee();
      } catch (F) {
        C(F.message || "Gagal membuat folder.", !0);
      }
    }
  }), y.addEventListener("click", async () => {
    if (!(!r.selected || !r.config.can_delete) && window.confirm(`Hapus "${r.selected.name}"?`)) {
      C("Menghapus...");
      try {
        const T = I({ path: r.selected.path }), F = await fetch(`${t}/delete`, { method: "POST", body: T, credentials: "same-origin" }), q = await F.json();
        if (L(q), !F.ok || q.status === !1) throw new Error(q.message || "Gagal menghapus");
        C(""), await ee();
      } catch (T) {
        C(T.message || "Gagal menghapus.", !0);
      }
    }
  });
  let qe = null;
  a.addEventListener("input", () => {
    clearTimeout(qe), qe = setTimeout(() => {
      r.query = a.value.trim(), ee();
    }, 250);
  }), An();
}
function At(n) {
  return String(n || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const FS = pe.create({
  name: "fontSize",
  addOptions() {
    return { types: ["textStyle"] };
  },
  addGlobalAttributes() {
    return [{
      types: this.options.types,
      attributes: {
        fontSize: {
          default: null,
          parseHTML: (n) => n.style.fontSize || null,
          renderHTML: (n) => n.fontSize ? { style: `font-size: ${n.fontSize}` } : {}
        }
      }
    }];
  },
  addCommands() {
    return {
      setFontSize: (n) => ({ chain: e }) => e().setMark("textStyle", { fontSize: n }).run(),
      unsetFontSize: () => ({ chain: n }) => n().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run()
    };
  }
}), gr = /* @__PURE__ */ new Map();
class HS {
  constructor(e, t = {}) {
    this.textarea = e, this.isSourceMode = !1, this.isFullscreen = !1, this.options = {
      height: 380,
      placeholder: "Tulis konten di sini...",
      sanitize: !0,
      readonly: !1,
      fileManagerUrl: null,
      csrfName: "",
      csrfHash: "",
      onOpenFileManager: null,
      ...t
    }, this._buildDom(), this._initEditor(), this._bindFormSync();
  }
  _buildDom() {
    this.wrapper = document.createElement("div"), this.wrapper.className = "dimasmce-wrapper", this.toolbarEl = document.createElement("div"), this.toolbarEl.className = "dimasmce-toolbar", this.toolbarEl.setAttribute("role", "toolbar"), this.contentEl = document.createElement("div"), this.contentEl.className = "dimasmce-content", this.contentEl.style.minHeight = `${this.options.height}px`, this.contentEl.addEventListener("click", (e) => {
      e.target === this.contentEl && this.editor && this.editor.commands.focus("end");
    }), this.sourceEl = document.createElement("textarea"), this.sourceEl.className = "dimasmce-source", this.sourceEl.style.minHeight = `${this.options.height}px`, this.sourceEl.style.display = "none", this.statusEl = document.createElement("div"), this.statusEl.className = "dimasmce-statusbar", this.statusEl.innerHTML = '<span>DimasMCE v1.1</span><span class="dimasmce-counter">0 kata · 0 karakter</span><span class="dimasmce-badge">XSS Protection: ON</span>', this.counterEl = this.statusEl.querySelector(".dimasmce-counter"), this.wrapper.appendChild(this.toolbarEl), this.wrapper.appendChild(this.contentEl), this.wrapper.appendChild(this.sourceEl), this.wrapper.appendChild(this.statusEl), this.textarea.style.display = "none", this.textarea.parentNode.insertBefore(this.wrapper, this.textarea.nextSibling);
  }
  _initEditor() {
    typeof window < "u" && window.CKEDITOR && (window.CKEDITOR.disableAutoInline = !0);
    const e = this.options.sanitize ? mr(this.textarea.value || "") : this.textarea.value || "";
    this.editor = new Hb({
      element: this.contentEl,
      editable: !this.options.readonly,
      content: e,
      editorProps: {
        transformPastedHTML: (t) => this.options.sanitize ? mr(t) : t
      },
      extensions: [
        W0,
        U0,
        vk,
        Ok,
        Lk.configure({ multicolor: !0 }),
        Dk,
        FS,
        Ik,
        Pk,
        g1.configure({
          openOnClick: !1,
          HTMLAttributes: { rel: "noopener noreferrer" }
        }),
        b1.configure({ allowBase64: !1 }),
        $k.configure({ nocookie: !0, modestBranding: !0 }),
        k1.configure({ types: ["heading", "paragraph"] }),
        S1.configure({ placeholder: this.options.placeholder }),
        Ck.configure({ resizable: !1 }),
        Tk,
        Ak,
        Ek,
        Vk
      ],
      onUpdate: () => {
        this.sync(), this._updateCounter(), this._updateToolbar && this._updateToolbar();
      },
      onSelectionUpdate: () => {
        this._updateToolbar && this._updateToolbar();
      }
    }), this._updateToolbar = _S(this), this._updateToolbar(), this._updateCounter();
  }
  _updateCounter() {
    if (!this.counterEl || !this.editor.storage.characterCount) return;
    const e = this.editor.storage.characterCount.words(), t = this.editor.storage.characterCount.characters();
    this.counterEl.textContent = `${e} kata · ${t} karakter`;
  }
  _bindFormSync() {
    const e = this.textarea.closest("form");
    e && (this._onSubmit = () => {
      this.isSourceMode ? this.setContent(this.sourceEl.value) : this.sync();
    }, e.addEventListener("submit", this._onSubmit));
  }
  openPreview() {
    const e = document.createElement("div");
    e.className = "dimasfm-overlay", e.innerHTML = `
      <div class="dimasfm-modal" style="max-width:780px;height:78vh;">
        <div class="dimasfm-header">
          <div class="dimasfm-title"><strong>Pratinjau Konten (Tersanitasi)</strong></div>
          <button type="button" class="dimasfm-close" title="Tutup">&times;</button>
        </div>
        <div class="dimasfm-body dimasmce-content"></div>
      </div>
    `, e.querySelector(".dimasfm-body").innerHTML = this.getContent();
    const t = () => e.remove();
    e.querySelector(".dimasfm-close").addEventListener("click", t), e.addEventListener("click", (r) => {
      r.target === e && t();
    }), document.body.appendChild(e);
  }
  toggleSourceView() {
    this.isSourceMode = !this.isSourceMode, this.isSourceMode ? (this.sourceEl.value = this.getContent(), this.contentEl.style.display = "none", this.sourceEl.style.display = "block") : (this.setContent(this.sourceEl.value), this.sourceEl.style.display = "none", this.contentEl.style.display = "block");
  }
  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen, this.wrapper.classList.toggle("dimasmce-fullscreen", this.isFullscreen), document.body.classList.toggle("dimasmce-no-scroll", this.isFullscreen);
  }
  insertImage(e, t = "") {
    return Ur(e) ? (this.editor.chain().focus().setImage({ src: e, alt: t }).run(), this.sync(), !0) : !1;
  }
  openFileManager(e = "image") {
    if (typeof this.options.onOpenFileManager == "function") {
      this.options.onOpenFileManager(this, e);
      return;
    }
    this.options.fileManagerUrl && zS(this, e);
  }
  sync() {
    this.textarea.value = this.getContent();
  }
  getContent() {
    const e = this.isSourceMode ? this.sourceEl.value : this.editor.getHTML();
    return this.options.sanitize ? mr(e) : e;
  }
  setContent(e) {
    const t = this.options.sanitize ? mr(e) : e;
    this.editor.commands.setContent(t, !1), this.sync(), this._updateCounter();
  }
  destroy() {
    this.isFullscreen && this.toggleFullscreen();
    const e = this.textarea.closest("form");
    e && this._onSubmit && e.removeEventListener("submit", this._onSubmit), this.editor.destroy(), this.wrapper.remove(), this.textarea.style.display = "", gr.delete(this.textarea);
  }
}
const VS = {
  version: "1.1.0",
  init(n = {}) {
    const e = n.selector || ".textarea";
    return (typeof e == "string" ? Array.from(document.querySelectorAll(e)) : [e]).map((r) => {
      if (gr.has(r))
        return gr.get(r);
      const i = new HS(r, n);
      return gr.set(r, i), i;
    });
  },
  get(n) {
    const e = typeof n == "string" ? document.querySelector(n) : n;
    return e && gr.get(e) || null;
  },
  sanitize: mr
};
export {
  VS as default
};
