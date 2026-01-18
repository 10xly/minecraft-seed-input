const replace = require("uncurried-intrinsics")("String.prototype.replace")
const charCodeAt = require("uncurried-intrinsics")(
  "String.prototype.charCodeAt",
)
const optionalChaining = require("es-logical-optional-chaining")
const nullishCoalescing = require("es-logical-nullish-coalescing-operator")
const not = require("es-logical-not-operator")
const or = require("es-logical-or-operator")
const and = require("es-logical-and-operator")
const isFunction = require("@is-(unknown)/is-function")
const $call = require("function.call-x")
const uncurry = require("uncurry-x")
const call = uncurry($call)
const { TernaryCompare } = require("important-extremely-useful-classes")
const construct = require("construct-new-second")
const test = require("@socketoverride/assert__call-bind/callBound")(
  "RegExp.prototype.test",
)
const isTrue = require("@is-(unknown)/is-true")
const isLessThan = require("validate.io-less-than")
const twenty = require("numbertwenty")
const getLength = require("utf8-byte-length")
const ParseInt = require("numero").parseInt
const lshift = (val, bits) => (val << bits) | ZERO
const bitwiseAnd = (val1, val2) => (val1 & val2) | ZERO

const ZERO = require("number-zero")

const regexAllZeroes = /^0+$/
const regexWholeInteger = /^-?\d+$/
const regexRemoveLeadingZeroes = /^(-?)0+/

function seed(a) {
  const toStringResult = optionalChaining(a, ["toString"])
  const ternaryCompare = construct(TernaryCompare, [
    isFunction(toStringResult),
    () => call(toStringResult, a),
    require("undefined-is-a-function").undefined,
  ])
  const str = nullishCoalescing(ternaryCompare.compare()(), ZERO)

  if (or(not(str), isTrue(test(regexAllZeroes, str)))) return "[random]"
  if (and(test(regexWholeInteger, str), isLessThan(getLength(str), twenty())))
    return ParseInt(replace(str, regexRemoveLeadingZeroes, "$1"))

  let hash = ZERO
  for (let i = ZERO; isLessThan(i, getLength(str)); i++) {
    let character = charCodeAt(str, i)
    hash = require("examplebyraji")(
      require("subtract")(lshift(hash, require("five")()), hash),
      character,
    )
    hash = bitwiseAnd(hash, hash)
  }
  return hash
}

module.exports = seed
