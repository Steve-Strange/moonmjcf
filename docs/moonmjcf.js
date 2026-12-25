var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TP315Steve_2dStrange8moonmjcf3xml10SourceSpan(param0, param1, param2) {
  this.file = param0;
  this.line = param1;
  this.col = param2;
}
function _M0TPC24math18correctly__rounded2DD(param0, param1) {
  this.hi = param0;
  this.lo = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(param0, param1, param2) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
}
function _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(param0, param1, param2, param3) {
  this.w = param0;
  this.x = param1;
  this.y = param2;
  this.z = param3;
}
function _M0TP315Steve_2dStrange8moonmjcf5model14CompilerConfig(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.angle = param0;
  this.eulerseq = param1;
  this.autolimits = param2;
  this.inertiafromgeom = param3;
  this.inertiagrouprange_min = param4;
  this.inertiagrouprange_max = param5;
  this.boundmass = param6;
  this.boundinertia = param7;
  this.balanceinertia = param8;
  this.meshdir = param9;
  this.texturedir = param10;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig.prototype.$tag = 9;
function _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute.prototype.$tag = 8;
function _M0DTPC15error5Error70Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidTopology(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error70Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidTopology.prototype.$tag = 7;
function _M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure.prototype.$tag = 6;
function _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eInvalidRoot(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eInvalidRoot.prototype.$tag = 5;
function _M0DTPC15error5Error61Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeNotFound(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error61Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeNotFound.prototype.$tag = 4;
function _M0DTPC15error5Error58Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeCycle(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error58Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeCycle.prototype.$tag = 3;
function _M0DTPC15error5Error56Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eXmlFailure(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error56Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eXmlFailure.prototype.$tag = 2;
function _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPB7FailureE2Ok.prototype.$tag = 1;
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB3MapGsRPB3MapGssEEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB3MapGssEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGlRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0DTPC16result6ResultGlRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
var _M0MPC16bigint6BigInt9from__int = (x) => BigInt(x);
var _M0MPC16bigint6BigInt11compare__js = (x, y) => x < y ? -1 : x > y ? 1 : 0;
var _M0MPC16bigint6BigInt9equal__js = (x, y) => x === y;
var _M0MPC16bigint6BigInt8is__zero = (x) => x === 0n;
var _M0MPC16bigint6BigInt12op__neg__ffi = (x) => -x;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__sub__ffi = (x, y) => x - y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt12op__div__ffi = (x, y) => x / y;
var _M0MPC16bigint6BigInt12op__mod__ffi = (x, y) => x % y;
var _M0MPC16bigint6BigInt7js__shl = (x, y) => x << BigInt(y);
var _M0MPC16bigint6BigInt7js__shr = (x, y) => x >> BigInt(y);
var _M0MPC16bigint6BigInt8js__land = (x, y) => x & y;
var _M0MPC16bigint6BigInt8to__uint = (x) => Number(BigInt.asUintN(32, x)) | 0;
var _M0MPC16bigint6BigInt7to__int = (x) => Number(BigInt.asIntN(32, x));
var _M0MPC16bigint6BigInt11bit__length = (n) => {
  if (n >= 0) {
    return n === 0n ? 0 : n.toString(2).length;
  } else {
    const absN = -n;
    const absMinus1 = absN - 1n;
    return absMinus1 === 0n ? 0 : absMinus1.toString(2).length;
  }
};
var _M0FPC16bigint7is__neg = (x) => x < 0n;
function _M0TP315Steve_2dStrange8moonmjcf3xml10XmlElement(param0, param1, param2, param3) {
  this.tag = param0;
  this.attrs = param1;
  this.children = param2;
  this.span = param3;
}
function _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf3xml7XmlAttr(param0, param1, param2) {
  this.name = param0;
  this.value = param1;
  this.span = param2;
}
function _M0TP315Steve_2dStrange8moonmjcf3xml6Parser(param0, param1, param2, param3, param4) {
  this.file = param0;
  this.chars = param1;
  this.pos = param2;
  this.line = param3;
  this.col = param4;
}
function _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGiERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf3ast7RawNode(param0, param1, param2, param3, param4) {
  this.tag = param0;
  this.attrs = param1;
  this.attr_spans = param2;
  this.children = param3;
  this.span = param4;
}
function _M0TPB9ArrayViewGUsRPB3MapGssEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast10RawDefaultE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf3ast10RawDefault(param0, param1, param2, param3) {
  this.class_name = param0;
  this.element_attrs = param1;
  this.children = param2;
  this.span = param3;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf3ast7RawMjcf(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.model_name = param0;
  this.compiler = param1;
  this.option = param2;
  this.defaults = param3;
  this.assets = param4;
  this.worldbody = param5;
  this.actuators = param6;
  this.tendons = param7;
  this.sensors = param8;
  this.equalities = param9;
  this.contacts = param10;
  this.keyframes = param11;
  this.extra_sections = param12;
  this.span = param13;
}
function $f64_reinterpret_i64(a) {
  $reinterpret_view.setFloat64(0, a, false);
  return BigInt.asUintN(64, $reinterpret_view.getBigUint64(0, false));
}
function _M0TPC24math18correctly__rounded7Reduced(param0, param1, param2) {
  this.k = param0;
  this.y = param1;
  this.err = param2;
}
function _M0TPC24math18correctly__rounded6SinCos(param0, param1) {
  this.sin = param0;
  this.cos = param1;
}
function _M0TPC24math18correctly__rounded6Approx(param0, param1) {
  this.value = param0;
  this.err = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf6math3d4Mat3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.m00 = param0;
  this.m01 = param1;
  this.m02 = param2;
  this.m10 = param3;
  this.m11 = param4;
  this.m12 = param5;
  this.m20 = param6;
  this.m21 = param7;
  this.m22 = param8;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatdERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatdERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatdERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatdERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf6math3d9Transform(param0, param1) {
  this.pos = param0;
  this.quat = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf6math3d6Eigen3(param0, param1, param2) {
  this.values = param0;
  this.vectors = param1;
  this.quat = param2;
}
function _M0TP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps(param0, param1, param2) {
  this.mass = param0;
  this.com = param1;
  this.inertia_com = param2;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf5model12OptionConfig(param0, param1, param2) {
  this.timestep = param0;
  this.gravity = param1;
  this.integrator = param2;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGUsRPB3MapGsRPB3MapGssEEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP315Steve_2dStrange8moonmjcf8compiler12DefaultTable(param0) {
  this.classes = param0;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf5model7GeomDef(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
  this.id = param0;
  this.name = param1;
  this.body_id = param2;
  this.kind = param3;
  this.pos = param4;
  this.quat = param5;
  this.size = param6;
  this.density = param7;
  this.mass = param8;
  this.group = param9;
  this.contype = param10;
  this.conaffinity = param11;
  this.mesh_name = param12;
  this.material_name = param13;
  this.rgba = param14;
  this.span = param15;
}
function _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf5model7SiteDef(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.id = param0;
  this.name = param1;
  this.body_id = param2;
  this.kind = param3;
  this.pos = param4;
  this.quat = param5;
  this.size = param6;
  this.group = param7;
  this.span = param8;
}
function _M0TP315Steve_2dStrange8moonmjcf5model8JointDef(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
  this.id = param0;
  this.name = param1;
  this.body_id = param2;
  this.joint_type = param3;
  this.qpos_adr = param4;
  this.dof_adr = param5;
  this.pos = param6;
  this.axis = param7;
  this.limited = param8;
  this.range_min = param9;
  this.range_max = param10;
  this.ref_val = param11;
  this.springref = param12;
  this.damping = param13;
  this.stiffness = param14;
  this.armature = param15;
  this.span = param16;
}
function _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf5model7BodyDef(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.id = param0;
  this.name = param1;
  this.parent_id = param2;
  this.pos = param3;
  this.quat = param4;
  this.mass = param5;
  this.ipos = param6;
  this.iquat = param7;
  this.inertia = param8;
  this.jnt_start = param9;
  this.jnt_num = param10;
  this.dof_start = param11;
  this.dof_num = param12;
  this.span = param13;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7GeomDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC13ref3RefGORP315Steve_2dStrange8moonmjcf3ast7RawNodeE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGURP315Steve_2dStrange8moonmjcf3ast7RawNodesRP315Steve_2dStrange8moonmjcf6math3d9TransformEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf6math3d13BodyMassPropsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11ActuatorDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf5model11ActuatorDef(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.id = param0;
  this.name = param1;
  this.kind = param2;
  this.target_type = param3;
  this.target_name = param4;
  this.gear = param5;
  this.ctrl_limited = param6;
  this.ctrl_min = param7;
  this.ctrl_max = param8;
  this.force_limited = param9;
  this.force_min = param10;
  this.force_max = param11;
  this.extra_attrs = param12;
  this.span = param13;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model9TendonDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model10TendonTermE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf5model10TendonTerm(param0, param1, param2, param3) {
  this.kind = param0;
  this.target_name = param1;
  this.coef = param2;
  this.sidesite = param3;
}
function _M0TP315Steve_2dStrange8moonmjcf5model9TendonDef(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.id = param0;
  this.name = param1;
  this.kind = param2;
  this.terms = param3;
  this.limited = param4;
  this.range_min = param5;
  this.range_max = param6;
  this.span = param7;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model9SensorDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf5model9SensorDef(param0, param1, param2, param3, param4, param5) {
  this.id = param0;
  this.name = param1;
  this.kind = param2;
  this.target_attr = param3;
  this.target_name = param4;
  this.span = param5;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11EqualityDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf5model11EqualityDef(param0, param1, param2, param3, param4) {
  this.id = param0;
  this.name = param1;
  this.kind = param2;
  this.attrs = param3;
  this.span = param4;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11KeyframeDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf5model11KeyframeDef(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.name = param1;
  this.time = param2;
  this.qpos = param3;
  this.qvel = param4;
  this.ctrl = param5;
  this.span = param6;
}
function _M0TP315Steve_2dStrange8moonmjcf8compiler12CompileState(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.cfg = param0;
  this.defaults = param1;
  this.bodies = param2;
  this.joints = param3;
  this.geoms = param4;
  this.sites = param5;
  this.qpos0 = param6;
  this.nq = param7;
  this.nv = param8;
  this.body_by_name = param9;
  this.joint_by_name = param10;
  this.geom_by_name = param11;
  this.site_by_name = param12;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7BodyDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model8JointDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7SiteDefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf5model7MjModel(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
  this.name = param0;
  this.compiler = param1;
  this.option = param2;
  this.bodies = param3;
  this.joints = param4;
  this.geoms = param5;
  this.sites = param6;
  this.actuators = param7;
  this.tendons = param8;
  this.sensors = param9;
  this.equalities = param10;
  this.keyframes = param11;
  this.nq = param12;
  this.nv = param13;
  this.qpos0 = param14;
  this.body_by_name = param15;
  this.joint_by_name = param16;
  this.geom_by_name = param17;
  this.site_by_name = param18;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics6MjDataRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics6MjDataRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics6MjDataRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics6MjDataRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf10kinematics6MjData(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
  this.qpos = param0;
  this.xpos = param1;
  this.xquat = param2;
  this.xmat = param3;
  this.xipos = param4;
  this.ximat = param5;
  this.xanchor = param6;
  this.xaxis = param7;
  this.jnt_world_quat = param8;
  this.geom_xpos = param9;
  this.geom_xmat = param10;
  this.site_xpos = param11;
  this.site_xmat = param12;
  this.subtree_mass = param13;
  this.subtree_com = param14;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics8JacobianRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics8JacobianRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics8JacobianRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics8JacobianRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf10kinematics8Jacobian(param0, param1, param2) {
  this.nv = param0;
  this.jacp = param1;
  this.jacr = param2;
}
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf8dynamics10MassMatrixRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf8dynamics10MassMatrixRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf8dynamics10MassMatrixRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf8dynamics10MassMatrixRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf8dynamics10MassMatrix(param0, param1) {
  this.nv = param0;
  this.data = param1;
}
function _M0DTPC16result6ResultGURPB5ArrayGdERPB5ArrayGdEERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPB5ArrayGdERPB5ArrayGdEERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURPB5ArrayGdERPB5ArrayGdEERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPB5ArrayGdERPB5ArrayGdEERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic(param0, param1, param2, param3) {
  this.code = param0;
  this.severity = param1;
  this.message = param2;
  this.span = param3;
}
function _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(param0) {
  this.diagnostics = param0;
}
function _M0TPB9ArrayViewGUsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok.prototype.$tag = 1;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
var _M0FP15Error13_2amethods__1 = { _0: "Steve-Strange/moonmjcf/xml.XmlError.SyntaxError", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__2 = { _0: "Steve-Strange/moonmjcf/ast.AstError.XmlFailure", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "Steve-Strange/moonmjcf/ast.AstError.IncludeCycle", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__4 = { _0: "Steve-Strange/moonmjcf/ast.AstError.IncludeNotFound", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__5 = { _0: "Steve-Strange/moonmjcf/ast.AstError.InvalidRoot", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__6 = { _0: "Steve-Strange/moonmjcf/compiler.CompileError.AstFailure", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__7 = { _0: "Steve-Strange/moonmjcf/compiler.CompileError.InvalidTopology", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__8 = { _0: "Steve-Strange/moonmjcf/compiler.CompileError.InvalidAttribute", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__9 = { _0: "Steve-Strange/moonmjcf/compiler.CompileError.InvalidConfig", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4, _M0FP15Error13_2amethods__5, _M0FP15Error13_2amethods__6, _M0FP15Error13_2amethods__7, _M0FP15Error13_2amethods__8, _M0FP15Error13_2amethods__9];
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS659 = 4294967295n;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv14base__err__str = "invalid base";
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1940 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1941 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1942 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1943 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1944 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1945 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1946 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1947 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1948 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1949 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1950 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1951 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1952 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1953 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1954 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1955 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1956 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1957 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1958 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1959 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1960 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1961 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1962 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1963 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1964 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1965 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1966 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1967 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1968 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1969 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1970 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1971 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1972 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1973 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1974 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1975 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1976 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1977 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1978 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1979 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1980 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1981 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1982 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1983 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1984 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1985 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1986 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1987 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1988 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1989 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1990 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1991 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1992 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1993 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1994 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1995 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1996 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1997 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1998 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1999 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2000 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1940, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1941, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1942, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1943, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1944, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1945, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1946, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1947, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1948, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1949, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1950, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1951, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1952, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1953, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1954, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1955, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1956, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1957, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1958, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1959, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1960, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1961, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1962, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1963, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1964, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1965, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1966, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1967, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1968, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1969, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1970, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1971, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1972, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1973, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1974, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1975, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1976, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1977, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1978, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1979, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1980, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1981, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1982, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1983, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1984, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1985, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1986, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1987, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1988, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1989, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1990, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1991, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1992, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1993, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1994, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1995, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1996, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1997, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1998, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1999, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2000];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2198 = 0n;
var _M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan7unknownN6recordS2498 = new _M0TP315Steve_2dStrange8moonmjcf3xml10SourceSpan("<memory>", 1, 1);
var _M0FPC24math18correctly__rounded10pio128__dd = new _M0TPC24math18correctly__rounded2DD(0.0245436926061702587, 9.56755311833869693e-19);
var _M0FPC24math18correctly__rounded20two__over__pi__limbs = [11743562013128004905n, 18169587780923219392n, 15808362127397457985n, 18325537948574664033n, 13196794004601950944n, 452944820249399836n, 18311050168422213438n, 16754012890938950788n, 16833452818741296705n, 4148332274289687028n, 11278244420634880059n, 2303758334597371919n, 17235013589178936607n, 7869616827067468215n, 5712322887342352941n, 8441921394348257659n, 4397547296490951402n, 7780917995555872008n, 6197850593633725355n, 17352294737506481693n, 12241788059513133832n, 7321029312681896000n, 10232134923975862065n, 434057876595779785n, 6981278439297468356n, 1856441605278927146n, 9464812105322863782n, 15974062069206549822n, 11961286854440793064n, 3657730280815492539n, 14068443620711489272n, 11473517316578377501n, 9795647568955057258n, 18045595464756118331n];
var _M0FPC24math18correctly__rounded14one__sixth__dd = new _M0TPC24math18correctly__rounded2DD(0.166666666666666657, 9.25185853854297e-18);
var _M0FPC24math18correctly__rounded10sin__table = [0, 0, 0.0245412285229122881, -9.18684901257787818e-20, 0.0490676743274180149, -6.79610372051828e-19, 0.0735645635996674263, -2.77849415062735933e-18, 0.0980171403295606, -1.63458236224425599e-18, 0.122410675199216196, 2.83545014899653353e-18, 0.146730474455361748, 3.72694714704656775e-18, 0.170961888760301217, 9.19199801817591e-18, 0.195090322016128276, -7.99107906846173126e-18, 0.219101240156869798, -3.65138122991507758e-19, 0.242980179903263899, -8.75143152971966316e-18, 0.266712757474898365, 2.09412225788266884e-17, 0.290284677254462387, -1.89279787077742515e-17, 0.313681740398891462, 1.45604472999689122e-17, 0.336889853392220051, -4.20009400334750924e-19, 0.359895036534988166, -1.76016871238392825e-17, 0.382683432365089782, -1.00507726964615876e-17, 0.405241314004989861, 9.91114019428998842e-18, 0.427555093430282085, 9.41118981629547262e-18, 0.449611329654606595, 4.88319242320352435e-18, 0.471396736825997642, 6.51667813606901296e-18, 0.492898192229784038, -1.02578316765621855e-18, 0.514102744193221772, -4.5712707523615624e-17, 0.534997619887097264, -5.3683132708358134e-17, 0.555570233019602178, 4.70941094056167682e-17, 0.575808191417845339, -3.79094954589427341e-17, 0.595699304492433357, -1.34386419365794672e-17, 0.615231590580626819, 2.62314177672669503e-17, 0.634393284163645488, 1.04209019292800346e-17, 0.653172842953776756, 8.5695642060026238e-18, 0.671558954847018441, -4.04890377492966925e-17, 0.689540544737066941, -1.58893232948067899e-17, 0.707106781186547573, -4.83364665672645673e-17, 0.724247082951466892, 2.91984713344030044e-17, 0.740951125354959106, -1.47086169522973452e-17, 0.757208846506484567, -1.99090987773355019e-17, 0.773010453362737, -3.25659070336497723e-17, 0.788346427626606228, 3.43969931540597076e-17, 0.803207531480644943, -3.30606098048149096e-17, 0.817584813151583711, -1.48831498124267717e-17, 0.831469612302545236, 1.40738569847280239e-18, 0.844853565249707117, -4.36313602968796371e-17, 0.857728610000272118, -4.81834479363366201e-17, 0.870086991108711461, -4.18885108685499682e-17, 0.881921264348355, -1.98432484058905621e-17, 0.893224301195515324, -4.11612391519089127e-18, 0.903989293123443338, -6.60975446874843085e-18, 0.914209755703530691, -3.6316182527814423e-17, 0.923879532511286738, 1.76450470843366771e-17, 0.932992798834738846, 4.20414155553843554e-17, 0.941544065183020806, -2.78963795476983411e-17, 0.949528180593036675, -7.55441519280433e-18, 0.956940335732208824, 4.05538698618757e-17, 0.96377606579543984, 2.64639505612200288e-17, 0.970031253194544, 1.83653003484288444e-17, 0.97570213003852857, -2.55725560812596856e-17, 0.980785280403230431, 1.85469399978250057e-17, 0.985277642388941222, 2.31556370279002067e-17, 0.989176509964781, -4.09873099370471114e-17, 0.99247953459871, 3.10930550954289061e-17, 0.995184726672196929, -4.24869136783044096e-17, 0.997290456678690207, 9.16476953711017346e-18, 0.998795456205172405, -1.22916933370754648e-17, 0.99969881869620425, -2.98514864037997529e-17, 1, -0];
var _M0FPC24math18correctly__rounded9pi__limbs = [14488038916154245684n, 14179128828124470481n, 2955010104097229940n, 147421033984662306n, 5857503583518590173n, 17263733006627652379n, 3470879405153129527n, 5755940542857986629n, 16466767132611215046n, 17603518614767922539n, 864511594326308845n, 17165588707022577573n, 12582815541414797286n, 5271575865889938237n, 13979310375781515013n, 11014195235928789914n, 7572309818504171359n, 9468076200223288726n];
var _M0FPC24math18correctly__rounded16slow__precisions = [256, 512, 1024];
var _M0FPC24math18correctly__rounded11atan__table = [0, 0, 0.0156237286204768313, -4.91360013656630395e-19, 0.0312398334302682774, -1.18844271158774798e-18, 0.0468407129159696539, -1.6556774422549521e-19, 0.06241880999595735, -1.54907563082950458e-18, 0.0779666338315423, 5.80455187314335664e-18, 0.0934767811585894698, -6.28447259954209545e-18, 0.108941956989865793, 6.82671220724095851e-18, 0.124354994546761438, -3.12532414245393831e-18, 0.139708874289163648, -2.95798642473158131e-18, 0.154996741923940973, 9.58541559411432383e-18, 0.170211925285474408, -3.54116407980212514e-18, 0.185347949995694761, 4.18069226884307898e-18, 0.200398553825878512, 3.13995428718444929e-18, 0.215357699697738048, 4.73816013007873289e-19, 0.230219587276843718, 1.23134045291427032e-17, 0.244978663126864143, 1.06987556187344514e-17, 0.259629629408257512, 1.92387549246153041e-17, 0.274167451119658789, 8.26135357516377348e-18, 0.28858736189407741, -1.42836995737725708e-17, 0.302884868374971417, -1.1010827903001369e-17, 0.317055753209147029, -1.89392892429264215e-17, 0.331096076704132103, -7.9526103757937987e-18, 0.345002177207105132, -2.29388047555783039e-17, 0.358770670270572245, -2.46238155826386349e-17, 0.372398446676754202, 1.96123115048456534e-17, 0.385882669398073752, 2.37882273249194087e-17, 0.399220769575252543, 2.24659810561704206e-17, 0.412410441597387323, -1.58765222777068909e-17, 0.425449637370042266, 2.33155307418928847e-17, 0.43833655985795783, -2.49427703062654091e-17, 0.451069655988523499, -2.27037952294204745e-17, 0.463647609000806094, 2.26987774529616871e-17, 0.476069330322761219, 1.46544873322567134e-17, 0.488333951056405535, -1.13732361893295846e-17, 0.500440813147294161, -4.71816750855187565e-17, 0.512389460310737732, -2.54627814728558035e-17, 0.524179628782913243, 5.52009411964166575e-18, 0.535811237960463704, -4.0637956834825575e-18, 0.547284380987436925, 4.92370967139625499e-17, 0.558599315343562441, -5.45563054859162639e-18, 0.569756453482978431, 1.22550620850541836e-17, 0.580756353567670414, -1.44146437819306691e-17, 0.591599710335111384, 4.92049545368677175e-17, 0.602287346134964152, 2.95043073722840231e-17, 0.612820202165241357, -3.15520618485862261e-17, 0.623199329934065904, 2.67240388514009508e-17, 0.633425882969144594, -2.72907674360152756e-17, 0.643501108793284371, 1.58347850514442862e-17, 0.653426341180761927, 3.58006348573400954e-17, 0.663202992706093286, -3.076054864429649e-17, 0.672832547593763208, -1.89931500971470508e-17, 0.682316554874748071, 6.94322367156000774e-18, 0.691656621853199871, -8.11715119228579578e-18, 0.700854407884450192, -1.98762623433581612e-17, 0.709911618463524907, -4.59716645058488703e-17, 0.718829999621624527, -2.1478388444456983e-17, 0.727611332626510676, 2.56932569739183885e-18, 0.736257428981428097, 3.47393764829945672e-17, 0.744770125716075149, 3.70831584913554675e-17, 0.753151280962194414, -2.42569346591820681e-17, 0.761402769805578417, 9.8500303327528219e-18, 0.769526480405658297, -3.70499190560272129e-17, 0.777524310373347793, -2.66764909519445022e-17, 0.785398163397448279, 3.06161699786838302e-17];
var _M0FPC24math18correctly__rounded6pi__dd = new _M0TPC24math18correctly__rounded2DD(3.14159265358979312, 1.22464679914735321e-16);
var _M0FPC24math18correctly__rounded8pio2__dd = new _M0TPC24math18correctly__rounded2DD(1.57079632679489656, 6.12323399573676604e-17);
var _M0FPC24math18correctly__rounded14one__third__dd = new _M0TPC24math18correctly__rounded2DD(0.333333333333333315, 1.85037170770859413e-17);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185 = new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(0, 0, 0);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__xN6recordS3186 = new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(1, 0, 0);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__yN6recordS3187 = new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(0, 1, 0);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188 = new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(0, 0, 1);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235 = new _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(1, 0, 0, 0);
var _M0MP315Steve_2dStrange8moonmjcf5model14CompilerConfig7defaultN6recordS3505 = new _M0TP315Steve_2dStrange8moonmjcf5model14CompilerConfig(0, "xyz", true, 0, 0, 5, 0, 0, false, "", "");
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FPC28internal7strconv20parse__int64_2einnerN6recordS2204 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2573 = new _M0TPC16string10StringView("#x", 0, 2);
var _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2574 = new _M0TPC16string10StringView("#X", 0, 2);
var _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2575 = new _M0TPC16string10StringView("#", 0, 1);
var _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__elementN6constrS2609 = 60;
var _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__elementN6constrS2610 = 60;
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2070 = 0n;
var _M0FPC24math18correctly__rounded13reduce__largeN6recordS2924 = new _M0TPC24math18correctly__rounded2DD(0, 0);
var _M0FP315Steve_2dStrange8moonmjcf6math3d12fromto__poseN6recordS3312 = new _M0TPC16string10StringView("fromto endpoints cannot coincide", 0, 32);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxesN6recordS3294 = new _M0TPC16string10StringView("xyaxes X vector cannot be zero", 0, 30);
var _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxesN6recordS3295 = new _M0TPC16string10StringView("xyaxes Y vector cannot be collinear with X", 0, 42);
var _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__rawN5tupleS4227 = { _0: "world", _1: 0 };
var _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__rawN7_2abindS4228 = [_M0FP315Steve_2dStrange8moonmjcf8compiler12compile__rawN5tupleS4227];
var _M0FP315Steve_2dStrange8moonmjcf8validate16check__raw__treeN6constrS5146 = "ball";
var _M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einnerN5tupleS5263 = { _0: "main", _1: true };
var _M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einnerN7_2abindS5264 = [_M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einnerN5tupleS5263];
var _M0FP315Steve_2dStrange8moonmjcf3web10lint__jsonN6constrS5368 = "editor.xml";
var _M0FP315Steve_2dStrange8moonmjcf3web14canonical__xmlN6constrS5376 = "editor.xml";
var _M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__pointN6recordS4406 = new _M0TPC16string10StringView("body_id out of range", 0, 20);
var _M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__siteN6recordS4451 = new _M0TPC16string10StringView("site_id out of range", 0, 20);
var _M0FP315Steve_2dStrange8moonmjcf8dynamics23rnea__inverse__dynamicsN6recordS4567 = new _M0TPC16string10StringView("qvel/qacc length mismatch with model.nv", 0, 39);
var _M0FP315Steve_2dStrange8moonmjcf3web13inspect__jsonN6constrS5393 = "editor.xml";
var _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__posN6recordS4458 = new _M0TPC16string10StringView("dimension mismatch in integrate_pos", 0, 35);
var _M0FP315Steve_2dStrange8moonmjcf8dynamics16actuator__forcesN6recordS4801 = new _M0TPC16string10StringView("ctrl length mismatch with model actuators", 0, 41);
var _M0FP315Steve_2dStrange8moonmjcf8dynamics15solve__choleskyN6recordS4717 = new _M0TPC16string10StringView("solve_cholesky dimension mismatch", 0, 33);
var _M0FP315Steve_2dStrange8moonmjcf8dynamics15passive__forcesN6recordS4755 = new _M0TPC16string10StringView("qvel length mismatch in passive_forces", 0, 38);
var _M0FP315Steve_2dStrange8moonmjcf8dynamics25forward__dynamics_2einnerN6recordS4910 = new _M0TPC16string10StringView("qvel length mismatch in forward_dynamics", 0, 40);
var _M0FP315Steve_2dStrange8moonmjcf3web15step__rk4__jsonN6constrS5472 = "editor.xml";
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP315Steve_2dStrange8moonmjcf5model9SensorDefEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP315Steve_2dStrange8moonmjcf5model9SensorDefEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_0(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS659);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS659);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS659));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IP016_24default__implPB2Eq10not__equalGOcE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGcE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(x, y) {
  return !_M0IP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf5model9JointTypeE(x, y) {
  return !_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB7Compare2ltGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2leGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) <= 0;
}
function _M0IP016_24default__implPB7Compare2geGRPC16bigint6BigIntE(x, y) {
  return _M0IPC16bigint6BigIntPB7Compare7compare(x, y) >= 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0FPB4failGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bEE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGuE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGbE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGbRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String8trim__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  let _tmp = _p;
  while (true) {
    const _p$2 = _tmp;
    if (_M0MPC16string6String24char__length__ge_2einner(_p$2.str, 1, _p$2.start, _p$2.end)) {
      const _p$3 = _M0MPC16string6String16unsafe__char__at(_p$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(_p$2.str, 0, _p$2.start, _p$2.end));
      const _tmp$2 = _p$2.str;
      const _p$4 = _M0MPC16string6String29offset__of__nth__char_2einner(_p$2.str, 1, _p$2.start, _p$2.end);
      let _tmp$3;
      if (_p$4 === undefined) {
        _tmp$3 = _p$2.end;
      } else {
        const _p$5 = _p$4;
        _tmp$3 = _p$5;
      }
      const _p$5 = new _M0TPC16string10StringView(_tmp$2, _tmp$3, _p$2.end);
      if (pred(_p$3)) {
        _tmp = _p$5;
        continue;
      }
      let _p$6;
      let _tmp$4 = _p$5;
      while (true) {
        const _p$7 = _tmp$4;
        _L: {
          if (_M0MPC16string6String24char__length__ge_2einner(_p$7.str, 1, _p$7.start, _p$7.end)) {
            const _p$8 = _M0MPC16string6String16unsafe__char__at(_p$7.str, _M0MPC16string6String29offset__of__nth__char_2einner(_p$7.str, -1, _p$7.start, _p$7.end));
            const _p$9 = new _M0TPC16string10StringView(_p$7.str, _p$7.start, _M0MPC16string6String29offset__of__nth__char_2einner(_p$7.str, -1, _p$7.start, _p$7.end));
            if (pred(_p$8)) {
              _tmp$4 = _p$9;
              continue;
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        }
        _p$6 = _p$7;
        break;
      }
      return new _M0TPC16string10StringView(_p$2.str, _p$2.start, _p$6.end);
    } else {
      return _p$2;
    }
  }
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0IPC16option6OptionPB2Eq5equalGcE(self, other) {
  if (self === -1) {
    return other === -1;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === -1) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option16unwrap__or__elseGcE(self, default$$) {
  if (self === -1) {
    return default$$();
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGssE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB3MapGsRPB3MapGssEEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB3MapGsRPB3MapGssEEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB3MapGsRPB3MapGssEEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB3MapGssEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB3MapGssEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB3MapGssEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB3MapGsRPB3MapGssEEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB3MapGsRPB3MapGssEEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB3MapGssEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB3MapGssEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB3MapGsRPB3MapGssEEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB3MapGsRPB3MapGssEEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB3MapGssEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB3MapGssEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB3MapGsRPB3MapGssEEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB3MapGssEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPB3MapGsRPB3MapGssEEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGssE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGssE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGssE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGssE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGssE(self, _entry);
        _M0MPB3Map11shift__backGssE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGssE(self, key) {
  _M0MPB3Map18remove__with__hashGssE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPC13int3Int8to__char(self) {
  _L: {
    if (self >= 0 && self <= 55295) {
      break _L;
    } else {
      if (self >= 57344 && self <= 1114111) {
        break _L;
      } else {
        return -1;
      }
    }
  }
  return self;
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPB7FailurePB4Show6output(self, logger) {
  const _Failure = self;
  const _msg = _Failure._0;
  logger.method_table.method_0(logger.self, "Failure: ");
  logger.method_table.method_4(logger.self, { self: _msg, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP315Steve_2dStrange8moonmjcf5model9SensorDefEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGsE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGsE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGdE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  _M0MPC15array5Array12unsafe__blitGdE(arr, 0, self, 0, len);
  return arr;
}
function _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE() {
  return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv14base__err__str));
}
function _M0FPC28internal7strconv25check__and__consume__base(view, base) {
  if (base === 0) {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$3;
                    break _L$4;
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$4;
                    break _L$4;
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$5;
                    break _L$3;
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$6;
                    break _L$3;
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$7;
                    break _L$2;
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$8;
                    break _L$2;
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 10, _1: view, _2: false });
  } else {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$3;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$4;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$5;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$6;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$7;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$8;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return base >= 2 && base <= 36 ? new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: base, _1: view, _2: false }) : _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGlE() {
  return new _M0DTPC16result6ResultGlRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGiE() {
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2070, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2198;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv19overflow__threshold(base, neg) {
  if (!neg) {
    if (base === 10) {
      return 922337203685477581n;
    } else {
      if (base === 16) {
        return 576460752303423488n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775807n) / BigInt.asIntN(64, _tmp)) + 1n);
      }
    }
  } else {
    if (base === 10) {
      return 17524406870024074036n;
    } else {
      if (base === 16) {
        return 17870283321406128128n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775808n) / BigInt.asIntN(64, _tmp));
      }
    }
  }
}
function _M0FPC28internal7strconv20parse__int64_2einner(str, radix) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(str, _M0FPC28internal7strconv20parse__int64_2einnerN6recordS2204)) {
    let neg;
    let rest;
    _L: {
      let rest$2;
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = false;
              rest = _x$2;
              break _L;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = true;
              rest = _x$3;
              break _L;
            }
            default: {
              rest$2 = str;
              break _L$2;
            }
          }
        } else {
          rest$2 = str;
          break _L$2;
        }
      }
      neg = false;
      rest = rest$2;
      break _L;
    }
    const _bind = _M0FPC28internal7strconv25check__and__consume__base(rest, radix);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    const _num_base = _bind$2._0;
    const _rest = _bind$2._1;
    const _allow_underscore = _bind$2._2;
    const overflow_threshold = _M0FPC28internal7strconv19overflow__threshold(_num_base, neg);
    let has_digit;
    if ((_rest.end - _rest.start | 0) >= 1) {
      const _x = _rest.str.charCodeAt(_rest.start);
      if (_x >= 48 && _x <= 57) {
        has_digit = true;
      } else {
        if (_x >= 97 && _x <= 122) {
          has_digit = true;
        } else {
          if (_x >= 65 && _x <= 90) {
            has_digit = true;
          } else {
            if ((_rest.end - _rest.start | 0) >= 2) {
              if (_x === 95) {
                const _x$2 = _rest.str.charCodeAt(_rest.start + 1 | 0);
                has_digit = _x$2 >= 48 && _x$2 <= 57 ? true : _x$2 >= 97 && _x$2 <= 122 ? true : _x$2 >= 65 && _x$2 <= 90;
              } else {
                has_digit = false;
              }
            } else {
              has_digit = false;
            }
          }
        }
      }
    } else {
      has_digit = false;
    }
    if (has_digit) {
      let _break_value;
      _L$2: {
        let _tmp = _rest;
        let _tmp$2 = 0n;
        let _tmp$3 = _allow_underscore;
        while (true) {
          const rest$2 = _tmp;
          const acc = _tmp$2;
          const allow_underscore = _tmp$3;
          let acc$2;
          let rest$3;
          let c;
          _L$3: {
            _L$4: {
              if ((rest$2.end - rest$2.start | 0) === 1) {
                const _x = rest$2.str.charCodeAt(rest$2.start);
                if (_x === 95) {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                } else {
                  const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                  const _tmp$4 = rest$2.str;
                  const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                  let _tmp$5;
                  if (_bind$3 === undefined) {
                    _tmp$5 = rest$2.end;
                  } else {
                    const _Some = _bind$3;
                    _tmp$5 = _Some;
                  }
                  const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                  acc$2 = acc;
                  rest$3 = _x$2;
                  c = _c;
                  break _L$4;
                }
              } else {
                if ((rest$2.end - rest$2.start | 0) >= 1) {
                  const _x = rest$2.str.charCodeAt(rest$2.start);
                  if (_x === 95) {
                    if (allow_underscore === false) {
                      const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _ok._0;
                      } else {
                        return _bind$3;
                      }
                    } else {
                      const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                      _tmp = _x$2;
                      _tmp$3 = false;
                      continue;
                    }
                  } else {
                    const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                    const _tmp$4 = rest$2.str;
                    const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                    let _tmp$5;
                    if (_bind$3 === undefined) {
                      _tmp$5 = rest$2.end;
                    } else {
                      const _Some = _bind$3;
                      _tmp$5 = _Some;
                    }
                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                    acc$2 = acc;
                    rest$3 = _x$2;
                    c = _c;
                    break _L$4;
                  }
                } else {
                  _break_value = acc;
                  break _L$2;
                }
              }
              break _L$3;
            }
            const c$2 = c;
            let d;
            if (c$2 >= 48 && c$2 <= 57) {
              d = c$2 - 48 | 0;
            } else {
              if (c$2 >= 97 && c$2 <= 122) {
                d = c$2 + -87 | 0;
              } else {
                if (c$2 >= 65 && c$2 <= 90) {
                  d = c$2 + -55 | 0;
                } else {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGiE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    d = _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            }
            if (d < _num_base) {
              if (neg) {
                if (BigInt.asIntN(64, acc$2) >= BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) - BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) <= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              } else {
                if (BigInt.asIntN(64, acc$2) < BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) + BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) >= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            } else {
              const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
            }
          }
          continue;
        }
      }
      return new _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(_break_value);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv18parse__int_2einner(str, radix) {
  const _bind = _M0FPC28internal7strconv20parse__int64_2einner(str, radix);
  let n;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    n = _ok._0;
  } else {
    return _bind;
  }
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 18446744071562067968n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
    const _bind$2 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Number(BigInt.asIntN(32, n)) | 0);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGlE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0IPC16bigint6BigIntPB7Compare7compare(self, other) {
  return _M0MPC16bigint6BigInt11compare__js(self, other);
}
function _M0IPC16bigint6BigIntPB2Eq5equal(self, other) {
  return _M0MPC16bigint6BigInt9equal__js(self, other);
}
function _M0IPC16bigint6BigIntPB3Neg3neg(self) {
  return _M0MPC16bigint6BigInt12op__neg__ffi(self);
}
function _M0IPC16bigint6BigIntPB3Add3add(self, other) {
  return _M0MPC16bigint6BigInt12op__add__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Sub3sub(self, other) {
  return _M0MPC16bigint6BigInt12op__sub__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mul3mul(self, other) {
  return _M0MPC16bigint6BigInt12op__mul__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Div3div(self, other) {
  return _M0MPC16bigint6BigInt12op__div__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mod3mod(self, other) {
  return _M0MPC16bigint6BigInt12op__mod__ffi(self, other);
}
function _M0MPC16bigint6BigInt8div__rem(self, other) {
  return { _0: _M0IPC16bigint6BigIntPB3Div3div(self, other), _1: _M0IPC16bigint6BigIntPB3Mod3mod(self, other) };
}
function _M0IPC16bigint6BigIntPB3Shl3shl(self, n) {
  if (n < 0) {
    $panic("negative shift count");
  }
  return _M0MPC16bigint6BigInt7js__shl(self, n);
}
function _M0IPC16bigint6BigIntPB3Shr3shr(self, n) {
  if (n < 0) {
    $panic("negative shift count");
  }
  return _M0MPC16bigint6BigInt7js__shr(self, n);
}
function _M0IPC16bigint6BigIntPB6BitAnd4land(self, other) {
  return _M0MPC16bigint6BigInt8js__land(self, other);
}
function _M0MPC16bigint6BigInt10to__uint64(self) {
  const hi = _M0MPC16bigint6BigInt8to__uint(_M0IPC16bigint6BigIntPB3Shr3shr(self, 32));
  const lo = _M0MPC16bigint6BigInt8to__uint(self);
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(hi >>> 0)) << BigInt(32 & 63)) | BigInt.asUintN(64, BigInt(lo >>> 0)));
}
function _M0MPC16bigint6BigInt3abs(self) {
  return _M0FPC16bigint7is__neg(self) ? _M0IPC16bigint6BigIntPB3Neg3neg(self) : self;
}
function _M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(self) {
  return `${self.file}:${_M0MPC13int3Int18to__string_2einner(self.line, 10)}:${_M0MPC13int3Int18to__string_2einner(self.col, 10)}`;
}
function _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement11new_2einner(tag, attrs, children, span) {
  return new _M0TP315Steve_2dStrange8moonmjcf3xml10XmlElement(tag, attrs, children, span);
}
function _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new(tag, attrs, children, span$46$opt) {
  let span;
  if (span$46$opt === undefined) {
    span = _M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan7unknownN6recordS2498;
  } else {
    const _Some = span$46$opt;
    span = _Some;
  }
  return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement11new_2einner(tag, attrs, children, span);
}
function _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement9get__attr(self, name) {
  const _bind = self.attrs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      if (a.name === name) {
        return a.value;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self) {
  return new _M0TP315Steve_2dStrange8moonmjcf3xml10SourceSpan(self.file, self.line, self.col);
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self) {
  if (self.pos < self.chars.len) {
    const _bind = self.chars;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return -1;
  }
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self) {
  if (self.pos >= self.chars.len) {
    return -1;
  }
  const _bind = self.chars;
  const _bind$2 = self.pos;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  const ch = _bind.buf[_bind$2];
  self.pos = self.pos + 1 | 0;
  if (ch === 10) {
    self.line = self.line + 1 | 0;
    self.col = 1;
  } else {
    self.col = self.col + 1 | 0;
  }
  return ch;
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, s) {
  const pat = _M0MPC16string6String9to__array(s);
  if ((self.pos + pat.len | 0) > self.chars.len) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < pat.len) {
      const _bind = self.chars;
      const _bind$2 = self.pos + i | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[_bind$2];
      if (i < 0 || i >= pat.len) {
        $panic();
      }
      if (_tmp$2 !== pat.buf[i]) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP315Steve_2dStrange8moonmjcf3xml6is__ws(c) {
  return c === 32 || (c === 9 || (c === 10 || c === 13));
}
function _M0FP315Steve_2dStrange8moonmjcf3xml15is__name__start(c) {
  return c >= 97 && c <= 122 || (c >= 65 && c <= 90 || (c === 95 || c === 58));
}
function _M0FP315Steve_2dStrange8moonmjcf3xml14is__name__char(c) {
  return _M0FP315Steve_2dStrange8moonmjcf3xml15is__name__start(c) || (c >= 48 && c <= 57 || (c === 45 || c === 46));
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self) {
  while (true) {
    _L: {
      _L$2: {
        const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self);
        if (_bind === -1) {
          break _L$2;
        } else {
          const _Some = _bind;
          const _c = _Some;
          if (_M0FP315Steve_2dStrange8moonmjcf3xml6is__ws(_c)) {
            _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      return;
    }
    continue;
  }
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10skip__misc(self) {
  while (true) {
    _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self);
    if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "<!--")) {
      const start_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
      let _tmp = 0;
      while (true) {
        const _i = _tmp;
        if (_i < 4) {
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          _tmp = _i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let closed = false;
      while (true) {
        if (!(self.pos >= self.chars.len)) {
          if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "-->")) {
            let _tmp$2 = 0;
            while (true) {
              const _i = _tmp$2;
              if (_i < 3) {
                _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
                _tmp$2 = _i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            closed = true;
            break;
          }
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          continue;
        } else {
          break;
        }
      }
      if (!closed) {
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("unterminated XML comment", start_span));
      }
    } else {
      if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "<?")) {
        const start_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
        _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
        _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
        let closed = false;
        while (true) {
          if (!(self.pos >= self.chars.len)) {
            if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "?>")) {
              _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
              _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
              closed = true;
              break;
            }
            _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
            continue;
          } else {
            break;
          }
        }
        if (!closed) {
          return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("unterminated processing instruction", start_span));
        }
      } else {
        if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "<!DOCTYPE")) {
          const start_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
          let closed = false;
          while (true) {
            if (!(self.pos >= self.chars.len)) {
              const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
              if (_bind === -1) {
              } else {
                const _Some = _bind;
                const _x = _Some;
                if (_x === 62) {
                  closed = true;
                  break;
                }
              }
              continue;
            } else {
              break;
            }
          }
          if (!closed) {
            return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("unterminated DOCTYPE declaration", start_span));
          }
        } else {
          break;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(undefined);
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10read__name(self) {
  const start_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
  _L: {
    _L$2: {
      const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self);
      if (_bind === -1) {
        break _L$2;
      } else {
        const _Some = _bind;
        const _c = _Some;
        if (_M0FP315Steve_2dStrange8moonmjcf3xml15is__name__start(_c)) {
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("expected XML identifier", start_span));
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    _L$2: {
      _L$3: {
        const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self);
        if (_bind === -1) {
          break _L$3;
        } else {
          const _Some = _bind;
          const _c = _Some;
          if (_M0FP315Steve_2dStrange8moonmjcf3xml14is__name__char(_c)) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _c);
            _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          } else {
            break _L$3;
          }
        }
        break _L$2;
      }
      break;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(buf.val);
}
function _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entity(name, span) {
  switch (name) {
    case "amp": {
      return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(38);
    }
    case "lt": {
      return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(60);
    }
    case "gt": {
      return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(62);
    }
    case "quot": {
      return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(34);
    }
    case "apos": {
      return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(39);
    }
    default: {
      if (_M0MPC16string6String11has__prefix(name, _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2573) || _M0MPC16string6String11has__prefix(name, _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2574)) {
        const _bind = name.length;
        const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(name, 0, _bind, 2);
        const hex_str = new _M0TPC16string10StringView(name, _bind$2, _bind);
        let code;
        let _try_err;
        _L: {
          _L$2: {
            const _bind$3 = _M0FPC28internal7strconv18parse__int_2einner(hex_str, 16);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              code = _ok._0;
            } else {
              const _err = _bind$3;
              _try_err = _err._0;
              break _L$2;
            }
            break _L;
          }
          return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`invalid hex entity &${name};`, span));
        }
        return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(_M0MPC16option6Option16unwrap__or__elseGcE(_M0MPC13int3Int8to__char(code), () => 63));
      } else {
        if (_M0MPC16string6String11has__prefix(name, _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entityN6recordS2575)) {
          const _bind = name.length;
          const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(name, 0, _bind, 1);
          const dec_str = new _M0TPC16string10StringView(name, _bind$2, _bind);
          let code;
          let _try_err;
          _L: {
            _L$2: {
              const _bind$3 = _M0FPC28internal7strconv18parse__int_2einner(dec_str, 10);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                code = _ok._0;
              } else {
                const _err = _bind$3;
                _try_err = _err._0;
                break _L$2;
              }
              break _L;
            }
            return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`invalid decimal entity &${name};`, span));
          }
          return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(_M0MPC16option6Option16unwrap__or__elseGcE(_M0MPC13int3Int8to__char(code), () => 63));
        } else {
          return new _M0DTPC16result6ResultGcRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`unknown XML entity &${name};`, span));
        }
      }
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser17read__attr__value(self) {
  const start_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
  let quote;
  _L: {
    _L$2: {
      const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
      if (_bind === -1) {
        break _L$2;
      } else {
        const _Some = _bind;
        const _x = _Some;
        switch (_x) {
          case 34: {
            quote = 34;
            break;
          }
          case 39: {
            quote = 39;
            break;
          }
          default: {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("expected quote to start attribute value", start_span));
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
    if (_bind === -1) {
      return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("unterminated attribute value", start_span));
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c === quote) {
        break;
      } else {
        if (_c === 38) {
          const ent_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
          const ebuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          let closed = false;
          while (true) {
            if (!(self.pos >= self.chars.len)) {
              const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
              if (_bind$2 === -1) {
                break;
              } else {
                const _Some$2 = _bind$2;
                const _x = _Some$2;
                if (_x === 59) {
                  closed = true;
                  break;
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(ebuf, _x);
                }
              }
              continue;
            } else {
              break;
            }
          }
          if (!closed) {
            return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("unterminated XML entity", ent_span));
          }
          const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf3xml14decode__entity(ebuf.val, ent_span);
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            return _bind$2;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _c);
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGsRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(buf.val);
}
function _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__element(self) {
  const elem_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
  _L: {
    _L$2: {
      const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
      if (_bind === -1) {
        break _L$2;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x === 60) {
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("expected '<'", elem_span));
  }
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10read__name(self);
  let tag;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    tag = _ok._0;
  } else {
    return _bind;
  }
  const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
  const _bind$2 = [];
  const seen_attrs = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  _L$2: while (true) {
    _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self);
    const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self);
    if (_bind$3 === -1) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`unexpected EOF inside <${tag}>`, elem_span));
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      switch (_x) {
        case 47: {
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          _L$3: {
            const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
            if (_bind$4 === -1) {
              break _L$3;
            } else {
              const _Some$2 = _bind$4;
              const _x$2 = _Some$2;
              if (_x$2 === 62) {
                return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf3xml10XmlElement(tag, attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), elem_span));
              } else {
                break _L$3;
              }
            }
          }
          return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("expected '>' after '/'", _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self)));
        }
        case 62: {
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          break _L$2;
        }
        default: {
          const attr_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
          const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10read__name(self);
          let aname;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            aname = _ok._0;
          } else {
            return _bind$4;
          }
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self);
          _L$4: {
            _L$5: {
              const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
              if (_bind$5 === -1) {
                break _L$5;
              } else {
                const _Some$2 = _bind$5;
                const _x$2 = _Some$2;
                if (_x$2 === 61) {
                } else {
                  break _L$5;
                }
              }
              break _L$4;
            }
            return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`expected '=' after attribute '${aname}'`, _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self)));
          }
          _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self);
          const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser17read__attr__value(self);
          let aval;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            aval = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0MPB3Map8containsGsbE(seen_attrs, aname)) {
            return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`duplicate attribute '${aname}' on <${tag}>`, attr_span));
          }
          _M0MPB3Map3setGsbE(seen_attrs, aname, true);
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, new _M0TP315Steve_2dStrange8moonmjcf3xml7XmlAttr(aname, aval, attr_span));
        }
      }
    }
    continue;
  }
  const children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
  while (true) {
    const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10skip__misc(self);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    if (self.pos >= self.chars.len) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`unclosed tag <${tag}>`, elem_span));
    }
    if (_M0MP315Steve_2dStrange8moonmjcf3xml6Parser12starts__with(self, "</")) {
      const close_span = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self);
      _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
      _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
      const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10read__name(self);
      let close_tag;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        close_tag = _ok._0;
      } else {
        return _bind$4;
      }
      _M0MP315Steve_2dStrange8moonmjcf3xml6Parser8skip__ws(self);
      _L$3: {
        _L$4: {
          const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
          if (_bind$5 === -1) {
            break _L$4;
          } else {
            const _Some = _bind$5;
            const _x = _Some;
            if (_x === 62) {
            } else {
              break _L$4;
            }
          }
          break _L$3;
        }
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("expected '>' in closing tag", _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(self)));
      }
      if (!(close_tag === tag)) {
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError(`mismatched closing tag </${close_tag}> for <${tag}>`, close_span));
      }
      break;
    } else {
      if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self), _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__elementN6constrS2609)) {
        const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__element(self);
        let _tmp;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _tmp);
      } else {
        while (true) {
          if (!(self.pos >= self.chars.len) && _M0IP016_24default__implPB2Eq10not__equalGOcE(_M0MP315Steve_2dStrange8moonmjcf3xml6Parser4peek(self), _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__elementN6constrS2610)) {
            _M0MP315Steve_2dStrange8moonmjcf3xml6Parser7advance(self);
            continue;
          } else {
            break;
          }
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf3xml10XmlElement(tag, attrs, children, elem_span));
}
function _M0FP315Steve_2dStrange8moonmjcf3xml23parse__document_2einner(input, file) {
  const chars = _M0MPC16string6String9to__array(input);
  let start = 0;
  let _tmp;
  if (chars.len > 0) {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 65279;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    start = 1;
  }
  const p = new _M0TP315Steve_2dStrange8moonmjcf3xml6Parser(file, chars, start, 1, 1);
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10skip__misc(p);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  if (p.pos >= p.chars.len) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("empty XML document", _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(p)));
  }
  const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser14parse__element(p);
  let root;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    root = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3xml6Parser10skip__misc(p);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (!(p.pos >= p.chars.len)) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fxml_2eXmlError_2eSyntaxError("trailing content after root element", _M0MP315Steve_2dStrange8moonmjcf3xml6Parser4span(p)));
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3xml10XmlElementRP315Steve_2dStrange8moonmjcf3xml8XmlErrorE2Ok(root);
}
function _M0FP315Steve_2dStrange8moonmjcf3xml22normalize__mjcf__float(tok) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String8trim__by(tok, _M0FP315Steve_2dStrange8moonmjcf3xml6is__ws));
  if (s.length === 0) {
    return s;
  }
  const chars = _M0MPC16string6String9to__array(s);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let idx = 0;
  if (0 >= chars.len) {
    $panic();
  }
  if (chars.buf[0] === 43) {
    idx = 1;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 45) {
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 45);
      idx = 1;
    }
  }
  let _tmp;
  if (idx < chars.len) {
    const _bind = idx;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind] === 46;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 48);
  }
  let _tmp$2 = idx;
  while (true) {
    const i = _tmp$2;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[i]);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = buf.val;
  const oc = _M0MPC16string6String9to__array(out);
  let _tmp$3;
  if (oc.len > 0) {
    const _bind = oc.len - 1 | 0;
    if (_bind < 0 || _bind >= oc.len) {
      $panic();
    }
    _tmp$3 = oc.buf[_bind] === 46;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 48);
    return buf.val;
  } else {
    return out;
  }
}
function _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(tok) {
  const norm = _M0FP315Steve_2dStrange8moonmjcf3xml22normalize__mjcf__float(tok);
  return _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(norm, 0, norm.length));
}
function _M0FP315Steve_2dStrange8moonmjcf3xml9split__ws(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let i = 0;
  const n = chars.len;
  while (true) {
    if (i < n) {
      while (true) {
        let _tmp;
        if (i < n) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp = _M0FP315Steve_2dStrange8moonmjcf3xml6is__ws(chars.buf[_bind]);
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i >= n) {
        break;
      }
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      while (true) {
        let _tmp;
        if (i < n) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp = !_M0FP315Steve_2dStrange8moonmjcf3xml6is__ws(chars.buf[_bind]);
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, buf.val);
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(s) {
  const toks = _M0FP315Steve_2dStrange8moonmjcf3xml9split__ws(s);
  const out = new _M0TPB5ArrayGdE([], 0);
  const _bind = toks.len;
  const _bind$2 = toks.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = _bind$2[_];
      const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(t);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      _M0MPC15array5Array4pushGdE(out, _tmp$2);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
}
function _M0FP315Steve_2dStrange8moonmjcf3xml11parse__ints(s) {
  const toks = _M0FP315Steve_2dStrange8moonmjcf3xml9split__ws(s);
  const out = new _M0TPB5ArrayGiE([], 0);
  const _bind = toks.len;
  const _bind$2 = toks.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = _bind$2[_];
      const _bind$3 = _M0FPC28internal7strconv18parse__int_2einner(new _M0TPC16string10StringView(t, 0, t.length), 0);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      _M0MPC15array5Array4pushGiE(out, _tmp$2);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGiERPC15error5ErrorE2Ok(out);
}
function _M0FP315Steve_2dStrange8moonmjcf3xml17parse__bool__mjcf(s) {
  const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String8trim__by(s, _M0FP315Steve_2dStrange8moonmjcf3xml6is__ws));
  switch (t) {
    case "true": {
      return new _M0DTPC16result6ResultGbRPC15error5ErrorE2Ok(true);
    }
    case "1": {
      return new _M0DTPC16result6ResultGbRPC15error5ErrorE2Ok(true);
    }
    case "false": {
      return new _M0DTPC16result6ResultGbRPC15error5ErrorE2Ok(false);
    }
    case "0": {
      return new _M0DTPC16result6ResultGbRPC15error5ErrorE2Ok(false);
    }
    default: {
      const _bind = `invalid MJCF boolean: ${s}`;
      return _M0FPB4failGbE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "xml/xml.mbt:533:10-533:44@Steve-Strange/moonmjcf");
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf3xml12escape__attr(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      switch (c) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 39: {
          const _p$5 = "&apos;";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf3xml13write__indent(buf, depth) {
  let _tmp = 0;
  while (true) {
    const _i = _tmp;
    if (_i < depth) {
      const _p = "  ";
      buf.val = `${buf.val}${_p}`;
      _tmp = _i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf3xml14write__element(buf, elem, depth) {
  _M0FP315Steve_2dStrange8moonmjcf3xml13write__indent(buf, depth);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 60);
  const _p = elem.tag;
  buf.val = `${buf.val}${_p}`;
  const _bind = elem.attrs;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      const _p$2 = a.name;
      buf.val = `${buf.val}${_p$2}`;
      const _p$3 = "=\"";
      buf.val = `${buf.val}${_p$3}`;
      const _p$4 = _M0FP315Steve_2dStrange8moonmjcf3xml12escape__attr(a.value);
      buf.val = `${buf.val}${_p$4}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (elem.children.len === 0) {
    const _p$2 = "/>\n";
    buf.val = `${buf.val}${_p$2}`;
    return;
  } else {
    const _p$2 = ">\n";
    buf.val = `${buf.val}${_p$2}`;
    const _bind$4 = elem.children;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const c = _bind$6[_];
        _M0FP315Steve_2dStrange8moonmjcf3xml14write__element(buf, c, depth + 1 | 0);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP315Steve_2dStrange8moonmjcf3xml13write__indent(buf, depth);
    const _p$3 = "</";
    buf.val = `${buf.val}${_p$3}`;
    const _p$4 = elem.tag;
    buf.val = `${buf.val}${_p$4}`;
    const _p$5 = ">\n";
    buf.val = `${buf.val}${_p$5}`;
    return;
  }
}
function _M0FP315Steve_2dStrange8moonmjcf3xml19serialize__document(root) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP315Steve_2dStrange8moonmjcf3xml14write__element(buf, root, 0);
  return buf.val;
}
function _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(self, key) {
  return _M0MPB3Map3getGssE(self.attrs, key);
}
function _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(self, key) {
  return _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(self.attr_spans, key), self.span);
}
function _M0FP315Steve_2dStrange8moonmjcf3ast16expand__includes(elem, includes, stack) {
  if (elem.tag === "include") {
    const _bind = _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement9get__attr(elem, "file");
    let inc_file;
    if (_bind === undefined) {
      return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error61Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeNotFound("<include> missing 'file' attribute", elem.span));
    } else {
      const _Some = _bind;
      inc_file = _Some;
    }
    const _bind$2 = stack.len;
    const _bind$3 = stack.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const s = _bind$3[_];
        if (s === inc_file) {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error58Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeCycle(`cyclic <include> detected: ${inc_file}`, elem.span));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0MPB3Map3getGssE(includes, inc_file);
    let src;
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error61Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eIncludeNotFound(`included file not found in VFS: ${inc_file}`, elem.span));
    } else {
      const _Some = _bind$4;
      src = _Some;
    }
    let inc_root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml23parse__document_2einner(src, inc_file);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          inc_root = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _SyntaxError = _try_err;
      const _msg = _SyntaxError._0;
      const _sp = _SyntaxError._1;
      return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error56Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eXmlFailure(_msg, _sp));
    }
    const next_stack = _M0MPC15array5Array4copyGsE(stack);
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(next_stack, inc_file);
    const expanded = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
    if (inc_root.tag === "mujocoinclude" || inc_root.tag === "mujoco") {
      const _bind$5 = inc_root.children;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$6) {
          const ch = _bind$7[_];
          const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf3ast16expand__includes(ch, includes, next_stack);
          let _bind$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _bind$9 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$10) {
              const ex = _bind$11[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(expanded, ex);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3ast16expand__includes(inc_root, includes, next_stack);
      let _bind$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _bind$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$7) {
          const ex = _bind$8[_];
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(expanded, ex);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok(expanded);
  }
  const new_children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
  const _bind = elem.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const ch = _bind$3[_];
      const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf3ast16expand__includes(ch, includes, stack);
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const ex = _bind$7[_$2];
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(new_children, ex);
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementERP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok(new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([_M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement11new_2einner(elem.tag, elem.attrs, new_children, elem.span)], 1));
}
function _M0FP315Steve_2dStrange8moonmjcf3ast13to__raw__node(elem) {
  const _bind = [];
  const attrs = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const attr_spans = _M0MPB3Map3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(new _M0TPB9ArrayViewGUsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(_bind$2, 0, 0), undefined);
  const _bind$3 = elem.attrs;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const a = _bind$5[_];
      _M0MPB3Map3setGssE(attrs, a.name, a.value);
      _M0MPB3Map3setGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(attr_spans, a.name, a.span);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const _bind$6 = elem.children;
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$7) {
      const c = _bind$8[_];
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf3ast13to__raw__node(c));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP315Steve_2dStrange8moonmjcf3ast7RawNode(elem.tag, attrs, attr_spans, children, elem.span);
}
function _M0FP315Steve_2dStrange8moonmjcf3ast20parse__default__node(node, is_top) {
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "class");
  let class_name;
  if (_bind === undefined) {
    class_name = is_top ? "main" : "";
  } else {
    const _Some = _bind;
    class_name = _Some;
  }
  const _bind$2 = [];
  const element_attrs = _M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind$2, 0, 0), undefined);
  const children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast10RawDefaultE([], 0);
  const _bind$3 = node.children;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const ch = _bind$5[_];
      if (ch.tag === "default") {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf3ast20parse__default__node(ch, false));
      } else {
        const _bind$6 = _M0MPB3Map3getGsRPB3MapGssEE(element_attrs, ch.tag);
        let existing;
        if (_bind$6 === undefined) {
          const _bind$7 = [];
          const m = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$7, 0, 0), undefined);
          _M0MPB3Map3setGsRPB3MapGssEE(element_attrs, ch.tag, m);
          existing = m;
        } else {
          const _Some = _bind$6;
          existing = _Some;
        }
        const _p = ch.attrs;
        let _tmp$2 = _p.head;
        while (true) {
          const _p$2 = _tmp$2;
          if (_p$2 === undefined) {
            break;
          } else {
            const _p$3 = _p$2;
            const _p$4 = _p$3;
            const _p$5 = _p$4.key;
            const _p$6 = _p$4.value;
            const _p$7 = _p$4.next;
            _M0MPB3Map3setGssE(existing, _p$5, _p$6);
            _tmp$2 = _p$7;
            continue;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP315Steve_2dStrange8moonmjcf3ast10RawDefault(class_name, element_attrs, children, node.span);
}
function _M0FP315Steve_2dStrange8moonmjcf3ast18parse__raw_2einner(input, file, includes) {
  let doc;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml23parse__document_2einner(input, file);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        doc = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _SyntaxError = _try_err;
    const _msg = _SyntaxError._0;
    const _sp = _SyntaxError._1;
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error56Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eXmlFailure(_msg, _sp));
  }
  const _p = doc.tag;
  const _p$2 = "mujoco";
  if (!(_p === _p$2)) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE3Err(new _M0DTPC15error5Error57Steve_2dStrange_2fmoonmjcf_2fast_2eAstError_2eInvalidRoot(`expected root element <mujoco>, got <${doc.tag}>`, doc.span));
  }
  const _bind = _M0FP315Steve_2dStrange8moonmjcf3ast16expand__includes(doc, includes, new _M0TPB5ArrayGsE([file], 1));
  let expanded_list;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    expanded_list = _ok._0;
  } else {
    return _bind;
  }
  if (0 >= expanded_list.len) {
    $panic();
  }
  const root = _M0FP315Steve_2dStrange8moonmjcf3ast13to__raw__node(expanded_list.buf[0]);
  const model_name = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(root, "model"), "MuJoCo Model");
  let compiler = undefined;
  let option = undefined;
  const defaults = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast10RawDefaultE([], 0);
  const assets = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  let worldbody = undefined;
  const actuators = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const tendons = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const sensors = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const equalities = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const contacts = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const keyframes = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const extra_sections = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3ast7RawNodeE([], 0);
  const _bind$2 = root.children;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const ch = _bind$4[_];
      const _bind$5 = ch.tag;
      switch (_bind$5) {
        case "compiler": {
          compiler = ch;
          break;
        }
        case "option": {
          option = ch;
          break;
        }
        case "default": {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(defaults, _M0FP315Steve_2dStrange8moonmjcf3ast20parse__default__node(ch, true));
          break;
        }
        case "asset": {
          const _bind$6 = ch.children;
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$7) {
              const item = _bind$8[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(assets, item);
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "worldbody": {
          const _bind$9 = worldbody;
          if (_bind$9 === undefined) {
            worldbody = ch;
          } else {
            const _Some = _bind$9;
            const _prev = _Some;
            const merged = _M0MPC15array5Array4copyGsE(_prev.children);
            const _bind$10 = ch.children;
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$11) {
                const item = _bind$12[_$2];
                _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(merged, item);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            worldbody = new _M0TP315Steve_2dStrange8moonmjcf3ast7RawNode(_prev.tag, _prev.attrs, _prev.attr_spans, merged, _prev.span);
          }
          break;
        }
        case "actuator": {
          const _bind$10 = ch.children;
          const _bind$11 = _bind$10.len;
          const _bind$12 = _bind$10.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$11) {
              const item = _bind$12[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(actuators, item);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "tendon": {
          const _bind$13 = ch.children;
          const _bind$14 = _bind$13.len;
          const _bind$15 = _bind$13.buf;
          let _tmp$4 = 0;
          while (true) {
            const _$2 = _tmp$4;
            if (_$2 < _bind$14) {
              const item = _bind$15[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(tendons, item);
              _tmp$4 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "sensor": {
          const _bind$16 = ch.children;
          const _bind$17 = _bind$16.len;
          const _bind$18 = _bind$16.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$17) {
              const item = _bind$18[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(sensors, item);
              _tmp$5 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "equality": {
          const _bind$19 = ch.children;
          const _bind$20 = _bind$19.len;
          const _bind$21 = _bind$19.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$20) {
              const item = _bind$21[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(equalities, item);
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "contact": {
          const _bind$22 = ch.children;
          const _bind$23 = _bind$22.len;
          const _bind$24 = _bind$22.buf;
          let _tmp$7 = 0;
          while (true) {
            const _$2 = _tmp$7;
            if (_$2 < _bind$23) {
              const item = _bind$24[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(contacts, item);
              _tmp$7 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case "keyframe": {
          const _bind$25 = ch.children;
          const _bind$26 = _bind$25.len;
          const _bind$27 = _bind$25.buf;
          let _tmp$8 = 0;
          while (true) {
            const _$2 = _tmp$8;
            if (_$2 < _bind$26) {
              const item = _bind$27[_$2];
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(keyframes, item);
              _tmp$8 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        default: {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(extra_sections, ch);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf3ast7RawMjcfRP315Steve_2dStrange8moonmjcf3ast8AstErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf3ast7RawMjcf(model_name, compiler, option, defaults, assets, worldbody, actuators, tendons, sensors, equalities, contacts, keyframes, extra_sections, root.span));
}
function _M0FPC24math18correctly__rounded9two__prod(a, b) {
  const p = a * b;
  const ta = 134217729 * a;
  const ah = ta - (ta - a);
  const al = a - ah;
  const tb = 134217729 * b;
  const bh = tb - (tb - b);
  const bl = b - bh;
  return new _M0TPC24math18correctly__rounded2DD(p, ah * bh - p + ah * bl + al * bh + al * bl);
}
function _M0FPC24math18correctly__rounded14fast__two__sum(a, b) {
  const s = a + b;
  return new _M0TPC24math18correctly__rounded2DD(s, b - (s - a));
}
function _M0FPC24math18correctly__rounded4pow2(k) {
  if (k >= -1022) {
    const _p = k + 1023 | 0;
    return $i64_reinterpret_f64(BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_p)) << BigInt(52 & 63)));
  } else {
    return $i64_reinterpret_f64(BigInt.asUintN(64, 1n << BigInt(k + 1074 & 63)));
  }
}
function _M0FPC24math18correctly__rounded20two__over__pi__chunk(start) {
  if (start <= -63) {
    return 0n;
  }
  const p = start - 1 | 0;
  if (p < 0) {
    return BigInt.asUintN(64, BigInt.asUintN(64, 0 >>> 0 < _M0FPC24math18correctly__rounded20two__over__pi__limbs.length ? _M0FPC24math18correctly__rounded20two__over__pi__limbs[0] : $oob()) >> BigInt(-p & 63));
  }
  const j = p / 64 | 0;
  const o = p % 64 | 0;
  if (o === 0) {
    return j >>> 0 < _M0FPC24math18correctly__rounded20two__over__pi__limbs.length ? _M0FPC24math18correctly__rounded20two__over__pi__limbs[j] : $oob();
  } else {
    const _tmp = BigInt.asUintN(64, (j >>> 0 < _M0FPC24math18correctly__rounded20two__over__pi__limbs.length ? _M0FPC24math18correctly__rounded20two__over__pi__limbs[j] : $oob()) << BigInt(o & 63));
    const _tmp$2 = j + 1 | 0;
    return BigInt.asUintN(64, _tmp | BigInt.asUintN(64, BigInt.asUintN(64, _tmp$2 >>> 0 < _M0FPC24math18correctly__rounded20two__over__pi__limbs.length ? _M0FPC24math18correctly__rounded20two__over__pi__limbs[_tmp$2] : $oob()) >> BigInt(64 - o & 63)));
  }
}
function _M0MPC24math18correctly__rounded2DD3mul(self, other) {
  const p = _M0FPC24math18correctly__rounded9two__prod(self.hi, other.hi);
  return _M0FPC24math18correctly__rounded14fast__two__sum(p.hi, p.lo + (self.hi * other.lo + self.lo * other.hi));
}
function _M0MPC24math18correctly__rounded2DD3neg(self) {
  return new _M0TPC24math18correctly__rounded2DD(-self.hi, -self.lo);
}
function _M0FPC24math18correctly__rounded13reduce__large(ax) {
  const bits = $f64_reinterpret_i64(ax);
  const m = BigInt.asUintN(64, BigInt.asUintN(64, bits & 4503599627370495n) | 4503599627370496n);
  const e = (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(52 & 63)))) | 0) - 1075 | 0;
  const start = e - 1 | 0;
  const w0 = _M0FPC24math18correctly__rounded20two__over__pi__chunk(start);
  const w1 = _M0FPC24math18correctly__rounded20two__over__pi__chunk(start + 64 | 0);
  const w2 = _M0FPC24math18correctly__rounded20two__over__pi__chunk(start + 128 | 0);
  const w3 = _M0FPC24math18correctly__rounded20two__over__pi__chunk(start + 192 | 0);
  const r0 = BigInt.asUintN(64, m * w3);
  const l2 = BigInt.asUintN(64, m * w2);
  const r1 = BigInt.asUintN(64, l2 + _M0MPC16uint646UInt647mul__hi(m, w3));
  const l1 = BigInt.asUintN(64, m * w1);
  const r2 = BigInt.asUintN(64, l1 + BigInt.asUintN(64, _M0MPC16uint646UInt647mul__hi(m, w2) + (BigInt.asUintN(64, r1) < BigInt.asUintN(64, l2) ? 1n : 0n)));
  const r3 = BigInt.asUintN(64, BigInt.asUintN(64, m * w0) + BigInt.asUintN(64, _M0MPC16uint646UInt647mul__hi(m, w1) + (BigInt.asUintN(64, r2) < BigInt.asUintN(64, l1) ? 1n : 0n)));
  let k = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, r3) >> BigInt(56 & 63)))) | 0;
  let a = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, r3 & 72057594037927935n) << BigInt(8 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, r2) >> BigInt(56 & 63)));
  let b = BigInt.asUintN(64, BigInt.asUintN(64, r2 << BigInt(8 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, r1) >> BigInt(56 & 63)));
  let c = BigInt.asUintN(64, BigInt.asUintN(64, r1 << BigInt(8 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, r0) >> BigInt(56 & 63)));
  const negative = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(63 & 63))) !== BigInt.asUintN(64, 0n);
  if (negative) {
    k = k + 1 | 0;
    c = BigInt.asUintN(64, 0n - c);
    b = BigInt.asUintN(64, BigInt.asUintN(64, 0n - b) - (BigInt.asUintN(64, c) !== BigInt.asUintN(64, 0n) ? 1n : 0n));
    a = BigInt.asUintN(64, BigInt.asUintN(64, 0n - a) - (BigInt.asUintN(64, b) !== BigInt.asUintN(64, 0n) || BigInt.asUintN(64, c) !== BigInt.asUintN(64, 0n) ? 1n : 0n));
  }
  let shift = 0;
  while (true) {
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) && shift < 128) {
      a = b;
      b = c;
      c = 0n;
      shift = shift + 64 | 0;
      continue;
    } else {
      break;
    }
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n)) {
    return new _M0TPC24math18correctly__rounded7Reduced(k & 255, _M0FPC24math18correctly__rounded13reduce__largeN6recordS2924, 6.52530446799852453e-55);
  }
  const l = $i64_clz(a);
  if (l > 0) {
    a = BigInt.asUintN(64, BigInt.asUintN(64, a << BigInt(l & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(64 - l & 63)));
    b = BigInt.asUintN(64, BigInt.asUintN(64, b << BigInt(l & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, c) >> BigInt(64 - l & 63)));
  }
  const shift$2 = shift + l | 0;
  const hi = $f64_convert_i64_u(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(11 & 63)))) * _M0FPC24math18correctly__rounded4pow2(-53 - shift$2 | 0);
  const lo = $f64_convert_i64_u(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a & 2047n) << BigInt(42 & 63)) | BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(22 & 63))))) * _M0FPC24math18correctly__rounded4pow2(-106 - shift$2 | 0);
  const f = _M0FPC24math18correctly__rounded14fast__two__sum(hi, lo);
  const y = _M0MPC24math18correctly__rounded2DD3mul(f, _M0FPC24math18correctly__rounded10pio128__dd);
  return new _M0TPC24math18correctly__rounded7Reduced(k & 255, negative ? _M0MPC24math18correctly__rounded2DD3neg(y) : y, 6.37236764452980911e-58);
}
function _M0FPC24math18correctly__rounded8two__sum(a, b) {
  const s = a + b;
  const bb = s - a;
  return new _M0TPC24math18correctly__rounded2DD(s, a - (s - bb) + (b - bb));
}
function _M0MPC24math18correctly__rounded2DD3add(self, other) {
  const s = _M0FPC24math18correctly__rounded8two__sum(self.hi, other.hi);
  const t = _M0FPC24math18correctly__rounded8two__sum(self.lo, other.lo);
  const s$2 = _M0FPC24math18correctly__rounded14fast__two__sum(s.hi, s.lo + t.hi);
  return _M0FPC24math18correctly__rounded14fast__two__sum(s$2.hi, s$2.lo + t.lo);
}
function _M0FPC24math18correctly__rounded14reduce__pio128(ax) {
  if (ax < 16777216) {
    const k = _M0MPC16double6Double5round(ax * 40.7436654315252085);
    const t = ax - k * 0.0245436914265155792;
    const s = _M0FPC24math18correctly__rounded8two__sum(t, -(k * 1.17965459622837443e-09));
    const p = _M0FPC24math18correctly__rounded9two__prod(k, 8.42234821587206089e-17);
    const y = _M0MPC24math18correctly__rounded2DD3add(s, new _M0TPC24math18correctly__rounded2DD(-p.hi, -p.lo - k * 1.32475432193264056e-33));
    return new _M0TPC24math18correctly__rounded7Reduced(_M0MPC16double6Double7to__int(k) & 255, y, 2.93873587705571877e-39);
  } else {
    return _M0FPC24math18correctly__rounded13reduce__large(ax);
  }
}
function _M0FPC24math18correctly__rounded14sin__cos__poly(y) {
  const y2 = _M0MPC24math18correctly__rounded2DD3mul(y, y);
  const z = y2.hi;
  const s3 = _M0MPC24math18correctly__rounded2DD3mul(_M0MPC24math18correctly__rounded2DD3mul(y2, y), _M0FPC24math18correctly__rounded14one__sixth__dd);
  const s5 = y.hi * z * z * (0.00833333333333333322 + z * (-0.000198412698412698413 + z * 2.75573192239858925e-06));
  const a = _M0FPC24math18correctly__rounded14fast__two__sum(y.hi, -s3.hi);
  const sin_y = _M0FPC24math18correctly__rounded14fast__two__sum(a.hi, a.lo + (y.lo - s3.lo + s5));
  const c4 = z * z * (0.0416666666666666644 + z * (-0.00138888888888888894 + z * (2.48015873015873e-05 + z * -2.75573192239858883e-07)));
  const h = _M0FPC24math18correctly__rounded14fast__two__sum(1, -0.5 * y2.hi);
  const cos_y = _M0FPC24math18correctly__rounded14fast__two__sum(h.hi, h.lo + (c4 - 0.5 * y2.lo));
  return new _M0TPC24math18correctly__rounded6SinCos(sin_y, cos_y);
}
function _M0MPC24math18correctly__rounded2DD11mul__double(self, other) {
  const p = _M0FPC24math18correctly__rounded9two__prod(self.hi, other);
  return _M0FPC24math18correctly__rounded14fast__two__sum(p.hi, p.lo + self.lo * other);
}
function _M0MPC24math18correctly__rounded2DD3sub(self, other) {
  return _M0MPC24math18correctly__rounded2DD3add(self, _M0MPC24math18correctly__rounded2DD3neg(other));
}
function _M0MPC24math18correctly__rounded2DD3div(self, other) {
  const q1 = self.hi / other.hi;
  const r = _M0MPC24math18correctly__rounded2DD3sub(self, _M0MPC24math18correctly__rounded2DD11mul__double(other, q1));
  return _M0FPC24math18correctly__rounded14fast__two__sum(q1, r.hi / other.hi);
}
function _M0FPC24math18correctly__rounded3big(n) {
  return _M0MPC16bigint6BigInt9from__int(n);
}
function _M0FPC24math18correctly__rounded8big__cos(r, wp) {
  const r2 = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(r, r), wp);
  let term = _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), wp);
  let sum = term;
  let k = 1;
  while (true) {
    if (!_M0MPC16bigint6BigInt8is__zero(term)) {
      term = _M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(term, r2), wp), _M0FPC24math18correctly__rounded3big(Math.imul((Math.imul(2, k) | 0) - 1 | 0, Math.imul(2, k) | 0) | 0));
      sum = (k % 2 | 0) === 1 ? _M0IPC16bigint6BigIntPB3Sub3sub(sum, term) : _M0IPC16bigint6BigIntPB3Add3add(sum, term);
      k = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum;
}
function _M0FPC24math18correctly__rounded16big__from__limbs(limbs) {
  let acc = _M0FPC24math18correctly__rounded3big(0);
  const _bind = limbs.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const limb = limbs[_];
      acc = _M0IPC16bigint6BigIntPB3Add3add(_M0IPC16bigint6BigIntPB3Shl3shl(acc, 64), limb);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FPC24math18correctly__rounded7big__piN9atan__invS3001(bits, n) {
  const n2 = _M0FPC24math18correctly__rounded3big(Math.imul(n, n) | 0);
  let power = _M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), bits), _M0FPC24math18correctly__rounded3big(n));
  let sum = power;
  let k = 1;
  while (true) {
    if (!_M0MPC16bigint6BigInt8is__zero(power)) {
      power = _M0IPC16bigint6BigIntPB3Div3div(power, n2);
      const term = _M0IPC16bigint6BigIntPB3Div3div(power, _M0FPC24math18correctly__rounded3big((Math.imul(2, k) | 0) + 1 | 0));
      sum = (k % 2 | 0) === 1 ? _M0IPC16bigint6BigIntPB3Sub3sub(sum, term) : _M0IPC16bigint6BigIntPB3Add3add(sum, term);
      k = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum;
}
function _M0FPC24math18correctly__rounded7big__pi(wp) {
  const table_bits = (Math.imul(_M0FPC24math18correctly__rounded9pi__limbs.length, 64) | 0) - 2 | 0;
  if (wp <= table_bits) {
    return _M0IPC16bigint6BigIntPB3Shr3shr(_M0FPC24math18correctly__rounded16big__from__limbs(_M0FPC24math18correctly__rounded9pi__limbs), table_bits - wp | 0);
  }
  const bits = wp + 32 | 0;
  return _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Sub3sub(_M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded7big__piN9atan__invS3001(bits, 5), 4), _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded7big__piN9atan__invS3001(bits, 239), 2)), 32);
}
function _M0FPC24math18correctly__rounded8big__sin(r, wp) {
  const r2 = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(r, r), wp);
  let term = r;
  let sum = r;
  let k = 1;
  while (true) {
    if (!_M0MPC16bigint6BigInt8is__zero(term)) {
      term = _M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(term, r2), wp), _M0FPC24math18correctly__rounded3big(Math.imul(Math.imul(2, k) | 0, (Math.imul(2, k) | 0) + 1 | 0) | 0));
      sum = (k % 2 | 0) === 1 ? _M0IPC16bigint6BigIntPB3Sub3sub(sum, term) : _M0IPC16bigint6BigIntPB3Add3add(sum, term);
      k = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum;
}
function _M0FPC24math18correctly__rounded9decompose(x) {
  const bits = BigInt.asUintN(64, $f64_reinterpret_i64(x) & 9223372036854775807n);
  const biased = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, bits) >> BigInt(52 & 63)))) | 0;
  return biased === 0 ? { _0: bits, _1: -1074 } : { _0: BigInt.asUintN(64, BigInt.asUintN(64, bits & 4503599627370495n) | 4503599627370496n), _1: biased - 1075 | 0 };
}
function _M0FPC24math18correctly__rounded12round__fixed(v, wp, err) {
  const l = _M0MPC16bigint6BigInt11bit__length(v);
  const ulp = (((l - 1 | 0) - wp | 0) - 52 | 0) > -1074 ? ((l - 1 | 0) - wp | 0) - 52 | 0 : -1074;
  const s = wp + ulp | 0;
  if (s <= 1) {
    return _M0FPC16double14not__a__number;
  }
  const n = _M0IPC16bigint6BigIntPB3Shr3shr(v, s);
  const rem = _M0IPC16bigint6BigIntPB3Sub3sub(v, _M0IPC16bigint6BigIntPB3Shl3shl(n, s));
  const half = _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), s - 1 | 0);
  if (_M0IP016_24default__implPB7Compare2leGRPC16bigint6BigIntE(_M0MPC16bigint6BigInt3abs(_M0IPC16bigint6BigIntPB3Sub3sub(rem, half)), _M0FPC24math18correctly__rounded3big(err))) {
    return _M0FPC16double14not__a__number;
  }
  if (ulp > -1074 && (_M0IPC16bigint6BigIntPB2Eq5equal(n, _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), 52)) && _M0IP016_24default__implPB7Compare2leGRPC16bigint6BigIntE(_M0IPC16bigint6BigIntPB3Add3add(rem, _M0IPC16bigint6BigIntPB3Shr3shr(half, 1)), _M0FPC24math18correctly__rounded3big(err)))) {
    return _M0FPC16double14not__a__number;
  }
  const n$2 = _M0IP016_24default__implPB7Compare2gtGRPC16bigint6BigIntE(rem, half) ? _M0IPC16bigint6BigIntPB3Add3add(n, _M0FPC24math18correctly__rounded3big(1)) : n;
  return $f64_convert_i64_u(BigInt.asUintN(64, _M0MPC16bigint6BigInt10to__uint64(n$2))) * _M0FPC24math18correctly__rounded4pow2(ulp);
}
function _M0MPC24math18correctly__rounded2DD13round__within(self, err) {
  const err$2 = err + Math.abs(self.hi) * 4.93038065763132378e-32;
  const up = self.hi + (self.lo + err$2);
  return up === self.hi + (self.lo - err$2) ? up : _M0FPC16double14not__a__number;
}
function _M0FPC24math18correctly__rounded14sin__cos__slow(x, cosine) {
  const _bind = _M0FPC24math18correctly__rounded9decompose(x);
  const _m = _bind._0;
  const _e = _bind._1;
  const two_over_pi_bits = Math.imul(_M0FPC24math18correctly__rounded20two__over__pi__limbs.length, 64) | 0;
  const product = _M0IPC16bigint6BigIntPB3Mul3mul(_m, _M0FPC24math18correctly__rounded16big__from__limbs(_M0FPC24math18correctly__rounded20two__over__pi__limbs));
  const _bind$2 = _M0FPC24math18correctly__rounded16slow__precisions.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const w = _M0FPC24math18correctly__rounded16slow__precisions[_];
      const wp = w + 16 | 0;
      const z = _M0IPC16bigint6BigIntPB3Shr3shr(product, (two_over_pi_bits - _e | 0) - wp | 0);
      const k = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Add3add(z, _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), wp - 1 | 0)), wp);
      const frac = _M0IPC16bigint6BigIntPB3Sub3sub(z, _M0IPC16bigint6BigIntPB3Shl3shl(k, wp));
      const r = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(_M0MPC16bigint6BigInt3abs(frac), _M0IPC16bigint6BigIntPB3Shr3shr(_M0FPC24math18correctly__rounded7big__pi(wp), 1)), wp);
      const r_negative = _M0IP016_24default__implPB7Compare2ltGRPC16bigint6BigIntE(frac, _M0FPC24math18correctly__rounded3big(0));
      const q = _M0MPC16bigint6BigInt7to__int(_M0IPC16bigint6BigIntPB6BitAnd4land(k, _M0FPC24math18correctly__rounded3big(3))) + (cosine ? 1 : 0) | 0;
      const v = (q & 1) === 0 ? _M0FPC24math18correctly__rounded8big__sin(r, wp) : _M0FPC24math18correctly__rounded8big__cos(r, wp);
      let negative = (q & 2) !== 0;
      if ((q & 1) === 0 && r_negative) {
        negative = !negative;
      }
      if (x < 0 && !cosine) {
        negative = !negative;
      }
      const result = _M0FPC24math18correctly__rounded12round__fixed(v, wp, wp);
      if (!(result !== result)) {
        return negative ? -result : result;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $panic("sin_cos_slow: rounding undecided");
}
function _M0FPC24math18correctly__rounded12sin__cos__dd(x, cosine) {
  const _bind = _M0FPC24math18correctly__rounded14reduce__pio128(Math.abs(x));
  const _k = _bind.k;
  const _y = _bind.y;
  const _err = _bind.err;
  const j = _k & 63;
  const q = (_k >> 6) + (cosine ? 1 : 0) | 0;
  const _bind$2 = _M0FPC24math18correctly__rounded14sin__cos__poly(_y);
  const _sin_y = _bind$2.sin;
  const _cos_y = _bind$2.cos;
  const _tmp = Math.imul(2, j) | 0;
  const _tmp$2 = _tmp >>> 0 < _M0FPC24math18correctly__rounded10sin__table.length ? _M0FPC24math18correctly__rounded10sin__table[_tmp] : $oob();
  const _tmp$3 = (Math.imul(2, j) | 0) + 1 | 0;
  const sin_j = new _M0TPC24math18correctly__rounded2DD(_tmp$2, _tmp$3 >>> 0 < _M0FPC24math18correctly__rounded10sin__table.length ? _M0FPC24math18correctly__rounded10sin__table[_tmp$3] : $oob());
  const _tmp$4 = 128 - (Math.imul(2, j) | 0) | 0;
  const _tmp$5 = _tmp$4 >>> 0 < _M0FPC24math18correctly__rounded10sin__table.length ? _M0FPC24math18correctly__rounded10sin__table[_tmp$4] : $oob();
  const _tmp$6 = 129 - (Math.imul(2, j) | 0) | 0;
  const cos_j = new _M0TPC24math18correctly__rounded2DD(_tmp$5, _tmp$6 >>> 0 < _M0FPC24math18correctly__rounded10sin__table.length ? _M0FPC24math18correctly__rounded10sin__table[_tmp$6] : $oob());
  const r = (q & 1) === 0 ? _M0MPC24math18correctly__rounded2DD3add(_M0MPC24math18correctly__rounded2DD3mul(sin_j, _cos_y), _M0MPC24math18correctly__rounded2DD3mul(cos_j, _sin_y)) : _M0MPC24math18correctly__rounded2DD3sub(_M0MPC24math18correctly__rounded2DD3mul(cos_j, _cos_y), _M0MPC24math18correctly__rounded2DD3mul(sin_j, _sin_y));
  const _p = (q & 2) !== 0;
  const _p$2 = x < 0 && !cosine;
  const negate = !(_p === _p$2);
  return new _M0TPC24math18correctly__rounded6Approx(negate ? _M0MPC24math18correctly__rounded2DD3neg(r) : r, Math.abs(r.hi) * 2.64697796016968856e-23 + _err);
}
function _M0FPC24math18correctly__rounded3sin(x) {
  if (!(x >= _M0FPB18double__min__value && x <= _M0FPB18double__max__value)) {
    return _M0FPC16double14not__a__number;
  }
  if (Math.abs(x) < 1.49011611938476562e-08) {
    return x;
  }
  const _bind = _M0FPC24math18correctly__rounded12sin__cos__dd(x, false);
  const _value = _bind.value;
  const _err = _bind.err;
  const r = _M0MPC24math18correctly__rounded2DD13round__within(_value, _err);
  return r !== r ? _M0FPC24math18correctly__rounded14sin__cos__slow(x, false) : r;
}
function _M0FPC24math18correctly__rounded3cos(x) {
  if (!(x >= _M0FPB18double__min__value && x <= _M0FPB18double__max__value)) {
    return _M0FPC16double14not__a__number;
  }
  if (Math.abs(x) < 7.45058059692382812e-09) {
    return 1;
  }
  const _bind = _M0FPC24math18correctly__rounded12sin__cos__dd(x, true);
  const _value = _bind.value;
  const _err = _bind.err;
  const r = _M0MPC24math18correctly__rounded2DD13round__within(_value, _err);
  return r !== r ? _M0FPC24math18correctly__rounded14sin__cos__slow(x, true) : r;
}
function _M0FPC24math18correctly__rounded10big__isqrt(n) {
  if (_M0MPC16bigint6BigInt8is__zero(n)) {
    return n;
  }
  let x = _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), (_M0MPC16bigint6BigInt11bit__length(n) + 1 | 0) / 2 | 0);
  while (true) {
    const y = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Add3add(x, _M0IPC16bigint6BigIntPB3Div3div(n, x)), 1);
    if (_M0IP016_24default__implPB7Compare2geGRPC16bigint6BigIntE(y, x)) {
      break;
    }
    x = y;
    continue;
  }
  return x;
}
function _M0FPC24math18correctly__rounded9big__atan(t, wp) {
  const one = _M0IPC16bigint6BigIntPB3Shl3shl(_M0FPC24math18correctly__rounded3big(1), wp);
  let t$2 = t;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < 4) {
      t$2 = _M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shl3shl(t$2, wp), _M0IPC16bigint6BigIntPB3Add3add(one, _M0FPC24math18correctly__rounded10big__isqrt(_M0IPC16bigint6BigIntPB3Add3add(_M0IPC16bigint6BigIntPB3Shl3shl(one, wp), _M0IPC16bigint6BigIntPB3Mul3mul(t$2, t$2)))));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const t2 = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(t$2, t$2), wp);
  let power = t$2;
  let sum = t$2;
  let k = 1;
  while (true) {
    if (!_M0MPC16bigint6BigInt8is__zero(power)) {
      power = _M0IPC16bigint6BigIntPB3Shr3shr(_M0IPC16bigint6BigIntPB3Mul3mul(power, t2), wp);
      const term = _M0IPC16bigint6BigIntPB3Div3div(power, _M0FPC24math18correctly__rounded3big((Math.imul(2, k) | 0) + 1 | 0));
      sum = (k % 2 | 0) === 1 ? _M0IPC16bigint6BigIntPB3Sub3sub(sum, term) : _M0IPC16bigint6BigIntPB3Add3add(sum, term);
      k = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0IPC16bigint6BigIntPB3Shl3shl(sum, 4);
}
function _M0FPC24math18correctly__rounded10big__atan2(n, d, wp) {
  return _M0IP016_24default__implPB7Compare2leGRPC16bigint6BigIntE(n, d) ? _M0FPC24math18correctly__rounded9big__atan(_M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shl3shl(n, wp), d), wp) : _M0IPC16bigint6BigIntPB3Sub3sub(_M0IPC16bigint6BigIntPB3Shr3shr(_M0FPC24math18correctly__rounded7big__pi(wp), 1), _M0FPC24math18correctly__rounded9big__atan(_M0IPC16bigint6BigIntPB3Div3div(_M0IPC16bigint6BigIntPB3Shl3shl(d, wp), n), wp));
}
function _M0FPC24math18correctly__rounded17atan2__slow__fromN5scaleS3103(shift, m, e) {
  return (e + shift | 0) >= 0 ? _M0IPC16bigint6BigIntPB3Shl3shl(m, e + shift | 0) : _M0IPC16bigint6BigIntPB3Shr3shr(m, -(e + shift | 0) | 0);
}
function _M0FPC24math18correctly__rounded17atan2__slow__from(y, x, w) {
  const _bind = _M0FPC24math18correctly__rounded9decompose(y);
  const _my = _bind._0;
  const _ey = _bind._1;
  const _bind$2 = _M0FPC24math18correctly__rounded9decompose(x);
  const _mx = _bind$2._0;
  const _ex = _bind$2._1;
  let _tmp = w;
  while (true) {
    const w$2 = _tmp;
    const wp = w$2 + 16 | 0;
    const _p = _ey + _M0MPC16bigint6BigInt11bit__length(_my) | 0;
    const _p$2 = _ex + _M0MPC16bigint6BigInt11bit__length(_mx) | 0;
    const shift = wp - (_p > _p$2 ? _p : _p$2) | 0;
    const a = _M0FPC24math18correctly__rounded10big__atan2(_M0FPC24math18correctly__rounded17atan2__slow__fromN5scaleS3103(shift, _my, _ey), _M0FPC24math18correctly__rounded17atan2__slow__fromN5scaleS3103(shift, _mx, _ex), wp);
    const a$2 = x < 0 ? _M0IPC16bigint6BigIntPB3Sub3sub(_M0FPC24math18correctly__rounded7big__pi(wp), a) : a;
    const result = _M0FPC24math18correctly__rounded12round__fixed(a$2, wp, Math.imul(16, wp) | 0);
    if (!(result !== result)) {
      return y < 0 ? -result : result;
    }
    _tmp = Math.imul(w$2, 2) | 0;
    continue;
  }
}
function _M0FPC24math18correctly__rounded11atan2__tiny(y, x) {
  const q = Math.abs(y) / x;
  let r;
  if (q > 2.22507385850720138e-308) {
    r = q;
  } else {
    const _bind = _M0FPC24math18correctly__rounded9decompose(y);
    const _my = _bind._0;
    const _ey = _bind._1;
    const _bind$2 = _M0FPC24math18correctly__rounded9decompose(x);
    const _mx = _bind$2._0;
    const _ex = _bind$2._1;
    const shift = (_ey - _ex | 0) + 1074 | 0;
    let num;
    let den;
    _L: {
      if (shift >= 0) {
        num = _M0IPC16bigint6BigIntPB3Shl3shl(_my, shift);
        den = _mx;
        break _L;
      } else {
        num = _my;
        den = _M0IPC16bigint6BigIntPB3Shl3shl(_mx, -shift | 0);
        break _L;
      }
    }
    const _bind$3 = _M0MPC16bigint6BigInt8div__rem(num, den);
    const _n = _bind$3._0;
    const _rem = _bind$3._1;
    const n = _M0IP016_24default__implPB7Compare2gtGRPC16bigint6BigIntE(_M0IPC16bigint6BigIntPB3Shl3shl(_rem, 1), den) ? _M0IPC16bigint6BigIntPB3Add3add(_n, _M0FPC24math18correctly__rounded3big(1)) : _n;
    r = $i64_reinterpret_f64(_M0MPC16bigint6BigInt10to__uint64(n));
  }
  return y < 0 ? -r : r;
}
function _M0FPC24math18correctly__rounded11atan2__slow(y, x) {
  if (x > 0 && Math.abs(y) < x * 4.33680868994201774e-19) {
    return _M0FPC24math18correctly__rounded11atan2__tiny(y, x);
  }
  return _M0FPC24math18correctly__rounded17atan2__slow__from(y, x, 256);
}
function _M0FPC24math18correctly__rounded8atan__dd(t) {
  const i = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(t.hi * 64));
  let u;
  if (i === 0) {
    u = t;
  } else {
    const c = (i + 0) * 0.015625;
    const num = _M0FPC24math18correctly__rounded8two__sum(t.hi - c, t.lo);
    const p = _M0FPC24math18correctly__rounded9two__prod(t.hi, c);
    const den = _M0FPC24math18correctly__rounded14fast__two__sum(1, p.hi);
    u = _M0MPC24math18correctly__rounded2DD3div(num, _M0FPC24math18correctly__rounded14fast__two__sum(den.hi, den.lo + p.lo + t.lo * c));
  }
  const u2 = _M0MPC24math18correctly__rounded2DD3mul(u, u);
  const z = u2.hi;
  const s3 = _M0MPC24math18correctly__rounded2DD3mul(_M0MPC24math18correctly__rounded2DD3mul(u2, u), _M0FPC24math18correctly__rounded14one__third__dd);
  const s5 = u.hi * z * z * (0.2 + z * (-0.142857142857142849 + z * (0.111111111111111105 + z * -0.0909090909090909116)));
  const a = _M0FPC24math18correctly__rounded14fast__two__sum(u.hi, -s3.hi);
  const atan_u = _M0FPC24math18correctly__rounded14fast__two__sum(a.hi, a.lo + (u.lo - s3.lo + s5));
  if (i === 0) {
    return atan_u;
  } else {
    const _tmp = Math.imul(2, i) | 0;
    const _tmp$2 = _tmp >>> 0 < _M0FPC24math18correctly__rounded11atan__table.length ? _M0FPC24math18correctly__rounded11atan__table[_tmp] : $oob();
    const _tmp$3 = (Math.imul(2, i) | 0) + 1 | 0;
    return _M0MPC24math18correctly__rounded2DD3add(new _M0TPC24math18correctly__rounded2DD(_tmp$2, _tmp$3 >>> 0 < _M0FPC24math18correctly__rounded11atan__table.length ? _M0FPC24math18correctly__rounded11atan__table[_tmp$3] : $oob()), atan_u);
  }
}
function _M0FPC24math18correctly__rounded12atan2__angle(n, d, swap, negative_x) {
  const a = _M0FPC24math18correctly__rounded8atan__dd(_M0MPC24math18correctly__rounded2DD3div(n, d));
  if (swap === false) {
    if (negative_x === false) {
      return a;
    } else {
      return _M0MPC24math18correctly__rounded2DD3sub(_M0FPC24math18correctly__rounded6pi__dd, a);
    }
  } else {
    if (negative_x === false) {
      return _M0MPC24math18correctly__rounded2DD3sub(_M0FPC24math18correctly__rounded8pio2__dd, a);
    } else {
      return _M0MPC24math18correctly__rounded2DD3add(_M0FPC24math18correctly__rounded8pio2__dd, a);
    }
  }
}
function _M0FPC24math18correctly__rounded9atan2__dd(a, b, x_negative) {
  const swap = a > b;
  const n = swap ? b : a;
  const d = swap ? a : b;
  const factor = _M0FPC24math18correctly__rounded4pow2(1023 - (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, $f64_reinterpret_i64(d)) >> BigInt(52 & 63)))) | 0) | 0);
  return _M0FPC24math18correctly__rounded12atan2__angle(new _M0TPC24math18correctly__rounded2DD(n * factor, 0), new _M0TPC24math18correctly__rounded2DD(d * factor, 0), swap, x_negative);
}
function _M0FPC24math18correctly__rounded5atan2(y, x) {
  if (x !== x || y !== y) {
    return _M0FPC16double14not__a__number;
  }
  const x_negative = BigInt.asIntN(64, $f64_reinterpret_i64(x)) < BigInt.asIntN(64, 0n);
  const a = Math.abs(y);
  const b = Math.abs(x);
  let angle;
  if (y === 0) {
    angle = x_negative ? 3.14159265358979312 : 0;
  } else {
    if (x === 0 || (y > _M0FPB18double__max__value || y < _M0FPB18double__min__value)) {
      angle = x > _M0FPB18double__max__value || x < _M0FPB18double__min__value ? (x_negative ? 2.35619449019234484 : 0.785398163397448279) : 1.57079632679489656;
    } else {
      if (x > _M0FPB18double__max__value || x < _M0FPB18double__min__value) {
        angle = x_negative ? 3.14159265358979312 : 0;
      } else {
        if (!x_negative && a < b * 4.33680868994201774e-19) {
          angle = _M0FPC24math18correctly__rounded11atan2__tiny(a, x);
        } else {
          const v = _M0FPC24math18correctly__rounded9atan2__dd(a, b, x_negative);
          const r = _M0MPC24math18correctly__rounded2DD13round__within(v, v.hi * 2.64697796016968856e-23);
          angle = r !== r ? _M0FPC24math18correctly__rounded11atan2__slow(a, x) : r;
        }
      }
    }
  }
  return BigInt.asIntN(64, $f64_reinterpret_i64(y)) < BigInt.asIntN(64, 0n) ? -angle : angle;
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d7sin__cr(x) {
  return _M0FPC24math18correctly__rounded3sin(x);
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d7cos__cr(x) {
  return _M0FPC24math18correctly__rounded3cos(x);
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d9atan2__cr(y, x) {
  return _M0FPC24math18correctly__rounded5atan2(y, x);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(x, y, z) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(x, y, z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(self, other) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(self.x + other.x, self.y + other.y, self.z + other.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(self, other) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(self.x - other.x, self.y - other.y, self.z - other.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33neg(self) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(-self.x, -self.y, -self.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(self, s) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(self.x * s, self.y * s, self.z * s);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(self, other) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(self.y * other.z - self.z * other.y, self.z * other.x - self.x * other.z, self.x * other.y - self.y * other.x);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(self) {
  return self.x * self.x + self.y * self.y + self.z * self.z;
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(self) {
  return Math.sqrt(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(self));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec39normalize(self) {
  const n = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(self);
  return n < 1e-15 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185 : _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(self, 1 / n);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec310is__finite(self) {
  const _p = self.x;
  if (!(_p !== _p)) {
    let _tmp;
    const _p$2 = self.y;
    if (!(_p$2 !== _p$2)) {
      let _tmp$2;
      const _p$3 = self.z;
      if (!(_p$3 !== _p$3)) {
        let _tmp$3;
        const _p$4 = self.x;
        if (!(_p$4 > _M0FPB18double__max__value || _p$4 < _M0FPB18double__min__value)) {
          let _tmp$4;
          const _p$5 = self.y;
          if (!(_p$5 > _M0FPB18double__max__value || _p$5 < _M0FPB18double__min__value)) {
            const _p$6 = self.z;
            _tmp$4 = !(_p$6 > _M0FPB18double__max__value || _p$6 < _M0FPB18double__min__value);
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Mat3(m00, m01, m02, m10, m11, m12, m20, m21, m22);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34zero() {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(0, 0, 0, 0, 0, 0, 0, 0, 0);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38identity() {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(1, 0, 0, 0, 1, 0, 0, 0, 1);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34diag(d) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(d.x, 0, 0, 0, d.y, 0, 0, 0, d.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat310from__cols(c0, c1, c2) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(c0.x, c1.x, c2.x, c0.y, c1.y, c2.y, c0.z, c1.z, c2.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat315from__symmetric(ixx, iyy, izz, ixy, ixz, iyz) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(ixx, ixy, ixz, ixy, iyy, iyz, ixz, iyz, izz);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33add(self, o) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(self.m00 + o.m00, self.m01 + o.m01, self.m02 + o.m02, self.m10 + o.m10, self.m11 + o.m11, self.m12 + o.m12, self.m20 + o.m20, self.m21 + o.m21, self.m22 + o.m22);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat39transpose(self) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(self.m00, self.m10, self.m20, self.m01, self.m11, self.m21, self.m02, self.m12, self.m22);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(self, b) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(self.m00 * b.m00 + self.m01 * b.m10 + self.m02 * b.m20, self.m00 * b.m01 + self.m01 * b.m11 + self.m02 * b.m21, self.m00 * b.m02 + self.m01 * b.m12 + self.m02 * b.m22, self.m10 * b.m00 + self.m11 * b.m10 + self.m12 * b.m20, self.m10 * b.m01 + self.m11 * b.m11 + self.m12 * b.m21, self.m10 * b.m02 + self.m11 * b.m12 + self.m12 * b.m22, self.m20 * b.m00 + self.m21 * b.m10 + self.m22 * b.m20, self.m20 * b.m01 + self.m21 * b.m11 + self.m22 * b.m21, self.m20 * b.m02 + self.m21 * b.m12 + self.m22 * b.m22);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(self, v) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Vec3(self.m00 * v.x + self.m01 * v.y + self.m02 * v.z, self.m10 * v.x + self.m11 * v.y + self.m12 * v.z, self.m20 * v.x + self.m21 * v.y + self.m22 * v.z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(w, x, y, z) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(w, x, y, z);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8norm__sq(self) {
  return self.w * self.w + self.x * self.x + self.y * self.y + self.z * self.z;
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat4norm(self) {
  return Math.sqrt(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8norm__sq(self));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(self) {
  const n = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat4norm(self);
  return n < 1e-15 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235 : new _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(self.w / n, self.x / n, self.y / n, self.z / n);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9canonical(self) {
  const q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(self);
  return q.w < 0 ? new _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(-q.w, -q.x, -q.y, -q.z) : q;
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(self, b) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d4Quat(self.w * b.w - self.x * b.x - self.y * b.y - self.z * b.z, self.w * b.x + self.x * b.w + self.y * b.z - self.z * b.y, self.w * b.y - self.x * b.z + self.y * b.w + self.z * b.x, self.w * b.z + self.x * b.y - self.y * b.x + self.z * b.w);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(self, v) {
  const qv = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(self.x, self.y, self.z);
  const t = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(qv, v), 2);
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(v, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(t, self.w)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(qv, t));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(self) {
  const q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(self);
  const w = q.w;
  const x = q.x;
  const y = q.y;
  const z = q.z;
  const xx = x * x;
  const yy = y * y;
  const zz = z * z;
  const xy = x * y;
  const xz = x * z;
  const yz = y * z;
  const wx = w * x;
  const wy = w * y;
  const wz = w * z;
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(1 - 2 * (yy + zz), 2 * (xy - wz), 2 * (xz + wy), 2 * (xy + wz), 1 - 2 * (xx + zz), 2 * (yz - wx), 2 * (xz - wy), 2 * (yz + wx), 1 - 2 * (xx + yy));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat10from__mat3(m) {
  const tr = m.m00 + m.m11 + m.m22;
  let q;
  if (tr > 0) {
    const s = Math.sqrt(tr + 1) * 2;
    q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(0.25 * s, (m.m21 - m.m12) / s, (m.m02 - m.m20) / s, (m.m10 - m.m01) / s);
  } else {
    if (m.m00 >= m.m11 && m.m00 >= m.m22) {
      const s = Math.sqrt(1 + m.m00 - m.m11 - m.m22) * 2;
      q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new((m.m21 - m.m12) / s, 0.25 * s, (m.m01 + m.m10) / s, (m.m02 + m.m20) / s);
    } else {
      if (m.m11 >= m.m22) {
        const s = Math.sqrt(1 + m.m11 - m.m00 - m.m22) * 2;
        q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new((m.m02 - m.m20) / s, (m.m01 + m.m10) / s, 0.25 * s, (m.m12 + m.m21) / s);
      } else {
        const s = Math.sqrt(1 + m.m22 - m.m00 - m.m11) * 2;
        q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new((m.m10 - m.m01) / s, (m.m02 + m.m20) / s, (m.m12 + m.m21) / s, 0.25 * s);
      }
    }
  }
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(q);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(axis, angle_rad) {
  const n = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(axis);
  if (n < 1e-15) {
    return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235;
  }
  const u = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(axis, 1 / n);
  const half = 0.5 * angle_rad;
  const s = _M0FP315Steve_2dStrange8moonmjcf6math3d7sin__cr(half);
  const c = _M0FP315Steve_2dStrange8moonmjcf6math3d7cos__cr(half);
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(c, u.x * s, u.y * s, u.z * s));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat19from__euler_2einner(angles, seq, is_degree) {
  const chars = _M0MPC16string6String9to__array(seq);
  if (chars.len !== 3) {
    const _bind = `invalid eulerseq length: ${seq}`;
    const _bind$2 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "math3d/math3d.mbt:518:5-518:44@Steve-Strange/moonmjcf");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  let vals_buf = [angles.x, angles.y, angles.z];
  let vals_len = 3;
  let q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 3) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const ch = chars.buf[i];
      let rad;
      if (is_degree) {
        if (i < 0 || i >= vals_len) {
          $panic();
        }
        const _p = vals_buf[i];
        rad = _p * 0.0174532925199432955;
      } else {
        if (i < 0 || i >= vals_len) {
          $panic();
        }
        rad = vals_buf[i];
      }
      let _bind;
      switch (ch) {
        case 120: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__xN6recordS3186, _1: false };
          break;
        }
        case 121: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__yN6recordS3187, _1: false };
          break;
        }
        case 122: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188, _1: false };
          break;
        }
        case 88: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__xN6recordS3186, _1: true };
          break;
        }
        case 89: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__yN6recordS3187, _1: true };
          break;
        }
        case 90: {
          _bind = { _0: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188, _1: true };
          break;
        }
        default: {
          const _bind$2 = `invalid eulerseq character in: ${seq}`;
          const _bind$3 = _M0FPB4failGURP315Steve_2dStrange8moonmjcf6math3d4Vec3bEE(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), "math3d/math3d.mbt:532:12-532:57@Steve-Strange/moonmjcf");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _bind = _ok._0;
          } else {
            return _bind$3;
          }
        }
      }
      const _axis = _bind._0;
      const _extrinsic = _bind._1;
      const qi = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(_axis, rad);
      q = _extrinsic ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(qi, q) : _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(q, qi);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(q));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxes(x_raw, y_raw) {
  const xn = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(x_raw);
  if (xn < 1e-15) {
    const _bind = _M0FPB4failGuE(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxesN6recordS3294, "math3d/math3d.mbt:545:5-545:43@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const x = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(x_raw, 1 / xn);
  const y_orth = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(y_raw, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(x, y_raw.x * x.x + y_raw.y * x.y + y_raw.z * x.z));
  const yn = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(y_orth);
  if (yn < 1e-15) {
    const _bind = _M0FPB4failGuE(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxesN6recordS3295, "math3d/math3d.mbt:551:5-551:55@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const y = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(y_orth, 1 / yn);
  const z = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(x, y);
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRPC15error5ErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat10from__mat3(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat310from__cols(x, y, z)));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11from__zaxis(z_raw) {
  const zn = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(z_raw);
  if (zn < 1e-15) {
    return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235;
  }
  const v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(z_raw, 1 / zn);
  const z0 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188;
  const axis = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(z0, v);
  const sin_sq = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(axis);
  const cos_a = z0.x * v.x + z0.y * v.y + z0.z * v.z;
  if (sin_sq < 1e-14) {
    return cos_a >= 0 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235 : _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__xN6recordS3186, 3.14159265358979312);
  } else {
    const angle = _M0FP315Steve_2dStrange8moonmjcf6math3d9atan2__cr(Math.sqrt(sin_sq), cos_a);
    return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(axis, angle);
  }
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d12fromto__pose(p1, p2) {
  const diff = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(p1, p2);
  const length = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(diff);
  if (length < 1e-12) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf6math3d12fromto__poseN6recordS3312, "math3d/math3d.mbt:590:5-590:45@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const mid = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(p1, p2), 0.5);
  const quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11from__zaxis(diff);
  return new _M0DTPC16result6ResultGURP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatdERPC15error5ErrorE2Ok({ _0: mid, _1: quat, _2: 0.5 * length });
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform3new(pos, quat) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d9Transform(pos, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(quat));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform8identity() {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d9Transform(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform7compose(self, child) {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d9Transform(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(self.pos, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(self.quat, child.pos)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(self.quat, child.quat)));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform12apply__point(self, p) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(self.pos, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(self.quat, p));
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform10apply__dir(self, d) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(self.quat, d);
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d19jacobi__eigen__sym3(sym) {
  let a_buf = [sym.m00, 0.5 * (sym.m01 + sym.m10), 0.5 * (sym.m02 + sym.m20), 0.5 * (sym.m01 + sym.m10), sym.m11, 0.5 * (sym.m12 + sym.m21), 0.5 * (sym.m02 + sym.m20), 0.5 * (sym.m12 + sym.m21), sym.m22];
  let a_len = 9;
  let v_buf = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  let v_len = 9;
  let _tmp = 0;
  while (true) {
    const _iter = _tmp;
    if (_iter < 60) {
      if (1 >= a_len) {
        $panic();
      }
      const _p = a_buf[1];
      const a01 = _p < 0 ? -_p : _p;
      if (2 >= a_len) {
        $panic();
      }
      const _p$2 = a_buf[2];
      const a02 = _p$2 < 0 ? -_p$2 : _p$2;
      if (5 >= a_len) {
        $panic();
      }
      const _p$3 = a_buf[5];
      const a12 = _p$3 < 0 ? -_p$3 : _p$3;
      let p;
      let q;
      let off;
      _L: {
        if (a01 >= a02 && a01 >= a12) {
          p = 0;
          q = 1;
          off = a01;
          break _L;
        } else {
          if (a02 >= a12) {
            p = 0;
            q = 2;
            off = a02;
            break _L;
          } else {
            p = 1;
            q = 2;
            off = a12;
            break _L;
          }
        }
      }
      if (off < 1e-15) {
        break;
      }
      const _bind = (Math.imul(p, 3) | 0) + p | 0;
      if (_bind < 0 || _bind >= a_len) {
        $panic();
      }
      const app = a_buf[_bind];
      const _bind$2 = (Math.imul(q, 3) | 0) + q | 0;
      if (_bind$2 < 0 || _bind$2 >= a_len) {
        $panic();
      }
      const aqq = a_buf[_bind$2];
      const _bind$3 = (Math.imul(p, 3) | 0) + q | 0;
      if (_bind$3 < 0 || _bind$3 >= a_len) {
        $panic();
      }
      const apq = a_buf[_bind$3];
      const tau = (aqq - app) / (2 * apq);
      const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
      const c = 1 / Math.sqrt(1 + t * t);
      const s = t * c;
      const _bind$4 = (Math.imul(p, 3) | 0) + p | 0;
      const _bind$5 = app - t * apq;
      if (_bind$4 < 0 || _bind$4 >= a_len) {
        $panic();
      }
      a_buf[_bind$4] = _bind$5;
      const _bind$6 = (Math.imul(q, 3) | 0) + q | 0;
      const _bind$7 = aqq + t * apq;
      if (_bind$6 < 0 || _bind$6 >= a_len) {
        $panic();
      }
      a_buf[_bind$6] = _bind$7;
      const _bind$8 = (Math.imul(p, 3) | 0) + q | 0;
      if (_bind$8 < 0 || _bind$8 >= a_len) {
        $panic();
      }
      a_buf[_bind$8] = 0;
      const _bind$9 = (Math.imul(q, 3) | 0) + p | 0;
      if (_bind$9 < 0 || _bind$9 >= a_len) {
        $panic();
      }
      a_buf[_bind$9] = 0;
      const r = (3 - p | 0) - q | 0;
      const _bind$10 = (Math.imul(r, 3) | 0) + p | 0;
      if (_bind$10 < 0 || _bind$10 >= a_len) {
        $panic();
      }
      const arp = a_buf[_bind$10];
      const _bind$11 = (Math.imul(r, 3) | 0) + q | 0;
      if (_bind$11 < 0 || _bind$11 >= a_len) {
        $panic();
      }
      const arq = a_buf[_bind$11];
      const _bind$12 = (Math.imul(r, 3) | 0) + p | 0;
      const _bind$13 = c * arp - s * arq;
      if (_bind$12 < 0 || _bind$12 >= a_len) {
        $panic();
      }
      a_buf[_bind$12] = _bind$13;
      const _bind$14 = (Math.imul(p, 3) | 0) + r | 0;
      const _bind$15 = (Math.imul(r, 3) | 0) + p | 0;
      if (_bind$15 < 0 || _bind$15 >= a_len) {
        $panic();
      }
      const _bind$16 = a_buf[_bind$15];
      if (_bind$14 < 0 || _bind$14 >= a_len) {
        $panic();
      }
      a_buf[_bind$14] = _bind$16;
      const _bind$17 = (Math.imul(r, 3) | 0) + q | 0;
      const _bind$18 = s * arp + c * arq;
      if (_bind$17 < 0 || _bind$17 >= a_len) {
        $panic();
      }
      a_buf[_bind$17] = _bind$18;
      const _bind$19 = (Math.imul(q, 3) | 0) + r | 0;
      const _bind$20 = (Math.imul(r, 3) | 0) + q | 0;
      if (_bind$20 < 0 || _bind$20 >= a_len) {
        $panic();
      }
      const _bind$21 = a_buf[_bind$20];
      if (_bind$19 < 0 || _bind$19 >= a_len) {
        $panic();
      }
      a_buf[_bind$19] = _bind$21;
      let _tmp$2 = 0;
      while (true) {
        const row = _tmp$2;
        if (row < 3) {
          const _bind$22 = (Math.imul(row, 3) | 0) + p | 0;
          if (_bind$22 < 0 || _bind$22 >= v_len) {
            $panic();
          }
          const vrp = v_buf[_bind$22];
          const _bind$23 = (Math.imul(row, 3) | 0) + q | 0;
          if (_bind$23 < 0 || _bind$23 >= v_len) {
            $panic();
          }
          const vrq = v_buf[_bind$23];
          const _bind$24 = (Math.imul(row, 3) | 0) + p | 0;
          const _bind$25 = c * vrp - s * vrq;
          if (_bind$24 < 0 || _bind$24 >= v_len) {
            $panic();
          }
          v_buf[_bind$24] = _bind$25;
          const _bind$26 = (Math.imul(row, 3) | 0) + q | 0;
          const _bind$27 = s * vrp + c * vrq;
          if (_bind$26 < 0 || _bind$26 >= v_len) {
            $panic();
          }
          v_buf[_bind$26] = _bind$27;
          _tmp$2 = row + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _iter + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= a_len) {
    $panic();
  }
  const _tmp$2 = a_buf[0];
  if (4 >= a_len) {
    $panic();
  }
  const _tmp$3 = a_buf[4];
  if (8 >= a_len) {
    $panic();
  }
  let vals_buf = [_tmp$2, _tmp$3, a_buf[8]];
  let vals_len = 3;
  if (0 >= v_len) {
    $panic();
  }
  const _tmp$4 = v_buf[0];
  if (3 >= v_len) {
    $panic();
  }
  const _tmp$5 = v_buf[3];
  if (6 >= v_len) {
    $panic();
  }
  const _tmp$6 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec39normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$4, _tmp$5, v_buf[6]));
  if (1 >= v_len) {
    $panic();
  }
  const _tmp$7 = v_buf[1];
  if (4 >= v_len) {
    $panic();
  }
  const _tmp$8 = v_buf[4];
  if (7 >= v_len) {
    $panic();
  }
  const _tmp$9 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec39normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$7, _tmp$8, v_buf[7]));
  if (2 >= v_len) {
    $panic();
  }
  const _tmp$10 = v_buf[2];
  if (5 >= v_len) {
    $panic();
  }
  const _tmp$11 = v_buf[5];
  if (8 >= v_len) {
    $panic();
  }
  let cols_buf = [_tmp$6, _tmp$9, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec39normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$10, _tmp$11, v_buf[8]))];
  let cols_len = 3;
  let idx_buf = [0, 1, 2];
  let idx_len = 3;
  let _tmp$12 = 0;
  while (true) {
    const i = _tmp$12;
    if (i < 3) {
      let _tmp$13 = i + 1 | 0;
      while (true) {
        const j = _tmp$13;
        if (j < 3) {
          if (j < 0 || j >= idx_len) {
            $panic();
          }
          const _bind = idx_buf[j];
          if (_bind < 0 || _bind >= vals_len) {
            $panic();
          }
          const _tmp$14 = vals_buf[_bind];
          if (i < 0 || i >= idx_len) {
            $panic();
          }
          const _bind$2 = idx_buf[i];
          if (_bind$2 < 0 || _bind$2 >= vals_len) {
            $panic();
          }
          if (_tmp$14 > vals_buf[_bind$2]) {
            if (i < 0 || i >= idx_len) {
              $panic();
            }
            const tmp = idx_buf[i];
            if (j < 0 || j >= idx_len) {
              $panic();
            }
            const _bind$3 = idx_buf[j];
            if (i < 0 || i >= idx_len) {
              $panic();
            }
            idx_buf[i] = _bind$3;
            if (j < 0 || j >= idx_len) {
              $panic();
            }
            idx_buf[j] = tmp;
          }
          _tmp$13 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$12 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= idx_len) {
    $panic();
  }
  const _bind = idx_buf[0];
  if (_bind < 0 || _bind >= vals_len) {
    $panic();
  }
  const d0 = vals_buf[_bind];
  if (1 >= idx_len) {
    $panic();
  }
  const _bind$2 = idx_buf[1];
  if (_bind$2 < 0 || _bind$2 >= vals_len) {
    $panic();
  }
  const d1 = vals_buf[_bind$2];
  if (2 >= idx_len) {
    $panic();
  }
  const _bind$3 = idx_buf[2];
  if (_bind$3 < 0 || _bind$3 >= vals_len) {
    $panic();
  }
  const d2 = vals_buf[_bind$3];
  if (0 >= idx_len) {
    $panic();
  }
  const _bind$4 = idx_buf[0];
  if (_bind$4 < 0 || _bind$4 >= cols_len) {
    $panic();
  }
  const c0 = cols_buf[_bind$4];
  if (1 >= idx_len) {
    $panic();
  }
  const _bind$5 = idx_buf[1];
  if (_bind$5 < 0 || _bind$5 >= cols_len) {
    $panic();
  }
  const c1 = cols_buf[_bind$5];
  if (2 >= idx_len) {
    $panic();
  }
  const _bind$6 = idx_buf[2];
  if (_bind$6 < 0 || _bind$6 >= cols_len) {
    $panic();
  }
  let c2 = cols_buf[_bind$6];
  const _p = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(c0, c1);
  const _p$2 = c2;
  if (_p.x * _p$2.x + _p.y * _p$2.y + _p.z * _p$2.z < 0) {
    c2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33neg(c2);
  }
  const rot = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat310from__cols(c0, c1, c2);
  const quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9canonical(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat10from__mat3(rot));
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d6Eigen3(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(d0, d1, d2), rot, quat);
}
function _M0MP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps4zero() {
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps(0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34zero());
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d21parallel__axis__shift(mass, d) {
  const d2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(d);
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33new(mass * (d2 - d.x * d.x), -mass * d.x * d.y, -mass * d.x * d.z, -mass * d.y * d.x, mass * (d2 - d.y * d.y), -mass * d.y * d.z, -mass * d.z * d.x, -mass * d.z * d.y, mass * (d2 - d.z * d.z));
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d20combine__mass__props(parts) {
  let total_mass = 0;
  let weighted_com = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
  const _bind = parts.len;
  const _bind$2 = parts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p.mass > 0) {
        total_mass = total_mass + p.mass;
        weighted_com = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(weighted_com, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(p.com, p.mass));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (total_mass <= 0) {
    return _M0MP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps4zero();
  }
  const com = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(weighted_com, 1 / total_mass);
  let total_i = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34zero();
  const _bind$3 = parts.len;
  const _bind$4 = parts.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const p = _bind$4[_];
      if (p.mass > 0) {
        const d = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(p.com, com);
        total_i = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33add(total_i, p.inertia_com), _M0FP315Steve_2dStrange8moonmjcf6math3d21parallel__axis__shift(p.mass, d));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps(total_mass, com, total_i);
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d21rotate__inertia__diag(diag, q) {
  const r = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(q);
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(r, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34diag(diag)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat39transpose(r));
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d20rotate__inertia__mat(inertia, r) {
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(r, inertia), _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat39transpose(r));
}
function _M0FP315Steve_2dStrange8moonmjcf6math3d22to__principal__inertia(props) {
  if (props.mass <= 0) {
    return { _0: 0, _1: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _2: _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, _3: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185 };
  }
  const eig = _M0FP315Steve_2dStrange8moonmjcf6math3d19jacobi__eigen__sym3(props.inertia_com);
  return { _0: props.mass, _1: props.com, _2: eig.quat, _3: eig.values };
}
function _M0IP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindPB2Eq5equal(_x_64, _x_65) {
  switch (_x_64) {
    case 0: {
      if (_x_65 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_65 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_65 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_65 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_65 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_65 === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_65 === 6) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_65 === 7) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind5parse(s) {
  switch (s) {
    case "plane": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(0);
    }
    case "sphere": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(1);
    }
    case "capsule": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(2);
    }
    case "ellipsoid": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(3);
    }
    case "cylinder": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(4);
    }
    case "box": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(5);
    }
    case "mesh": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(6);
    }
    case "hfield": {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindRPC15error5ErrorE2Ok(7);
    }
    default: {
      const _bind = `unknown MJCF geom type: ${s}`;
      return _M0FPB4failGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "inertia/inertia.mbt:25:10-25:46@Steve-Strange/moonmjcf");
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind7as__str(self) {
  switch (self) {
    case 0: {
      return "plane";
    }
    case 1: {
      return "sphere";
    }
    case 2: {
      return "capsule";
    }
    case 3: {
      return "ellipsoid";
    }
    case 4: {
      return "cylinder";
    }
    case 5: {
      return "box";
    }
    case 6: {
      return "mesh";
    }
    default: {
      return "hfield";
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia17primitive__volume(kind, size) {
  switch (kind) {
    case 1: {
      const r = size.x;
      return 4.18879020478639053 * r * r * r;
    }
    case 2: {
      const r$2 = size.x;
      const h = 2 * size.y;
      return 3.14159265358979312 * r$2 * r$2 * h + 4.18879020478639053 * r$2 * r$2 * r$2;
    }
    case 4: {
      const r$3 = size.x;
      const h$2 = 2 * size.y;
      return 3.14159265358979312 * r$3 * r$3 * h$2;
    }
    case 5: {
      return 8 * size.x * size.y * size.z;
    }
    case 3: {
      return 4.18879020478639053 * size.x * size.y * size.z;
    }
    case 0: {
      return 0;
    }
    case 6: {
      return 0;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia25primitive__local__inertia(kind, size, mass) {
  if (mass <= 0) {
    return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
  }
  _L: {
    switch (kind) {
      case 1: {
        const i = 0.4 * mass * size.x * size.x;
        return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(i, i, i);
      }
      case 2: {
        const r = size.x;
        const hl = size.y;
        const h = 2 * hl;
        const v_cyl = 3.14159265358979312 * r * r * h;
        const v_sph = 4.18879020478639053 * r * r * r;
        const v_tot = v_cyl + v_sph;
        if (v_tot <= 0) {
          return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
        }
        const m_cyl = mass * (v_cyl / v_tot);
        const m_sph = mass * (v_sph / v_tot);
        const izz = m_cyl * (0.5 * r * r) + m_sph * (0.4 * r * r);
        const ixy_cyl = m_cyl * (3 * r * r + h * h) / 12;
        const ixy_sph = m_sph * (0.4 * r * r + hl * hl + 0.75 * r * hl);
        const ixy = ixy_cyl + ixy_sph;
        return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(ixy, ixy, izz);
      }
      case 4: {
        const r$2 = size.x;
        const h$2 = 2 * size.y;
        const ixy$2 = mass * (3 * r$2 * r$2 + h$2 * h$2) / 12;
        const izz$2 = 0.5 * mass * r$2 * r$2;
        return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(ixy$2, ixy$2, izz$2);
      }
      case 5: {
        const sx2 = size.x * size.x;
        const sy2 = size.y * size.y;
        const sz2 = size.z * size.z;
        return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(mass * (sy2 + sz2) / 3, mass * (sx2 + sz2) / 3, mass * (sx2 + sy2) / 3);
      }
      case 3: {
        const sx2$2 = size.x * size.x;
        const sy2$2 = size.y * size.y;
        const sz2$2 = size.z * size.z;
        return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(mass * (sy2$2 + sz2$2) / 5, mass * (sx2$2 + sz2$2) / 5, mass * (sx2$2 + sy2$2) / 5);
      }
      case 0: {
        break _L;
      }
      case 6: {
        break _L;
      }
      default: {
        break _L;
      }
    }
  }
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia17geom__mass__props(kind, pos, quat, size, density, explicit_mass) {
  let mass;
  if (explicit_mass.$tag === 1) {
    const _Some = explicit_mass;
    mass = _Some._0;
  } else {
    mass = density * _M0FP315Steve_2dStrange8moonmjcf7inertia17primitive__volume(kind, size);
  }
  if (mass <= 0) {
    return _M0MP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps4zero();
  }
  const local_diag = _M0FP315Steve_2dStrange8moonmjcf7inertia25primitive__local__inertia(kind, size, mass);
  const inertia_body = _M0FP315Steve_2dStrange8moonmjcf6math3d21rotate__inertia__diag(local_diag, quat);
  return new _M0TP315Steve_2dStrange8moonmjcf6math3d13BodyMassProps(mass, pos, inertia_body);
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia39satisfies__triangle__inequality_2einner(diag, tol) {
  return diag.x > 0 && (diag.y > 0 && (diag.z > 0 && (diag.x + diag.y + tol >= diag.z && (diag.y + diag.z + tol >= diag.x && diag.z + diag.x + tol >= diag.y))));
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia27balance__principal__inertia(diag) {
  if (_M0FP315Steve_2dStrange8moonmjcf7inertia39satisfies__triangle__inequality_2einner(diag, 1e-12)) {
    return diag;
  }
  const avg = (diag.x + diag.y + diag.z) / 3;
  const v = avg > 0 ? avg : 0;
  return _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(v, v, v);
}
function _M0FP315Steve_2dStrange8moonmjcf7inertia22apply__inertia__bounds(mass, diag, boundmass, boundinertia, balance) {
  const m = mass < boundmass ? boundmass : mass;
  const d0 = diag.x < boundinertia ? boundinertia : diag.x;
  const d1 = diag.y < boundinertia ? boundinertia : diag.y;
  const d2 = diag.z < boundinertia ? boundinertia : diag.z;
  const d = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(d0, d1, d2);
  const final_d = balance ? _M0FP315Steve_2dStrange8moonmjcf7inertia27balance__principal__inertia(d) : d;
  return { _0: m, _1: final_d };
}
function _M0IP315Steve_2dStrange8moonmjcf5model9AngleUnitPB2Eq5equal(_x_88, _x_89) {
  if (_x_88 === 0) {
    if (_x_89 === 0) {
      return true;
    } else {
      return false;
    }
  } else {
    if (_x_89 === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(_x_40, _x_41) {
  switch (_x_40) {
    case 0: {
      if (_x_41 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_41 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_41 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_41 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf5model12OptionConfig7default() {
  return new _M0TP315Steve_2dStrange8moonmjcf5model12OptionConfig(0.002, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(0, 0, -9.81), "Euler");
}
function _M0MP315Steve_2dStrange8moonmjcf5model9JointType2nq(self) {
  switch (self) {
    case 0: {
      return 7;
    }
    case 1: {
      return 4;
    }
    case 2: {
      return 1;
    }
    default: {
      return 1;
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf5model9JointType2nv(self) {
  switch (self) {
    case 0: {
      return 6;
    }
    case 1: {
      return 3;
    }
    case 2: {
      return 1;
    }
    default: {
      return 1;
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf5model7MjModel9joint__id(self, name) {
  return _M0MPB3Map3getGsiE(self.joint_by_name, name);
}
function _M0MP315Steve_2dStrange8moonmjcf5model7MjModel11total__mass(self) {
  let sum = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < self.bodies.len) {
      const _tmp$2 = sum;
      const _bind = self.bodies;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      sum = _tmp$2 + _bind.buf[i].mass;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sum;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler16is__orient__attr(name) {
  return name === "quat" || (name === "axisangle" || (name === "euler" || (name === "xyaxes" || name === "zaxis")));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler19merge__partial__vec(parent_val, child_val) {
  const p = _M0FP315Steve_2dStrange8moonmjcf3xml9split__ws(parent_val);
  const c = _M0FP315Steve_2dStrange8moonmjcf3xml9split__ws(child_val);
  if (c.len >= p.len) {
    return child_val;
  }
  const merged = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < p.len) {
      if (i < c.len) {
        if (i < 0 || i >= c.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(merged, c.buf[i]);
      } else {
        if (i < 0 || i >= p.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(merged, p.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < merged.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      }
      if (i < 0 || i >= merged.len) {
        $panic();
      }
      const _p = merged.buf[i];
      buf.val = `${buf.val}${_p}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler12merge__attrs(base, over) {
  const _bind = [];
  const out = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
  let _tmp = base.head;
  while (true) {
    const _p = _tmp;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.key;
      const _p$5 = _p$3.value;
      const _p$6 = _p$3.next;
      _M0MPB3Map3setGssE(out, _p$4, _p$5);
      _tmp = _p$6;
      continue;
    }
  }
  const has_new_orient = new _M0TPB8MutLocalGbE(false);
  const has_new_fromto = new _M0TPB8MutLocalGbE(false);
  let _tmp$2 = over.head;
  while (true) {
    const _p = _tmp$2;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.key;
      const _p$5 = _p$3.next;
      if (_M0FP315Steve_2dStrange8moonmjcf8compiler16is__orient__attr(_p$4)) {
        has_new_orient.val = true;
      }
      if (_p$4 === "fromto") {
        has_new_fromto.val = true;
      }
      _tmp$2 = _p$5;
      continue;
    }
  }
  if (has_new_orient.val || has_new_fromto.val) {
    _M0MPB3Map6removeGssE(out, "quat");
    _M0MPB3Map6removeGssE(out, "axisangle");
    _M0MPB3Map6removeGssE(out, "euler");
    _M0MPB3Map6removeGssE(out, "xyaxes");
    _M0MPB3Map6removeGssE(out, "zaxis");
  }
  if (has_new_fromto.val) {
    _M0MPB3Map6removeGssE(out, "pos");
  }
  let _tmp$3 = over.head;
  while (true) {
    const _p = _tmp$3;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.key;
      const _p$5 = _p$3.value;
      const _p$6 = _p$3.next;
      if (_p$4 === "size") {
        const _p$7 = _M0MPB3Map3getGssE(out, "size");
        if (_p$7 === undefined) {
          _M0MPB3Map3setGssE(out, "size", _p$5);
        } else {
          const _p$8 = _p$7;
          const _p$9 = _p$8;
          _M0MPB3Map3setGssE(out, "size", _M0FP315Steve_2dStrange8moonmjcf8compiler19merge__partial__vec(_p$9, _p$5));
        }
      } else {
        _M0MPB3Map3setGssE(out, _p$4, _p$5);
      }
      _tmp$3 = _p$6;
      continue;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler15clone__tag__map(src) {
  const _bind = [];
  const out = _M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind, 0, 0), undefined);
  let _tmp = src.head;
  while (true) {
    const _p = _tmp;
    if (_p === undefined) {
      break;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _p$4 = _p$3.key;
      const _p$5 = _p$3.value;
      const _p$6 = _p$3.next;
      const _p$7 = [];
      const _p$8 = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_p$7, 0, 0), undefined);
      let _tmp$2 = _p$5.head;
      while (true) {
        const _p$9 = _tmp$2;
        if (_p$9 === undefined) {
          break;
        } else {
          const _p$10 = _p$9;
          const _p$11 = _p$10;
          const _p$12 = _p$11.key;
          const _p$13 = _p$11.value;
          const _p$14 = _p$11.next;
          _M0MPB3Map3setGssE(_p$8, _p$12, _p$13);
          _tmp$2 = _p$14;
          continue;
        }
      }
      _M0MPB3Map3setGsRPB3MapGssEE(out, _p$4, _p$8);
      _tmp = _p$6;
      continue;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler23register__default__tree(table, node, parent_tags) {
  const merged = _M0FP315Steve_2dStrange8moonmjcf8compiler15clone__tag__map(parent_tags);
  const _p = node.element_attrs;
  let _tmp = _p.head;
  while (true) {
    const _p$2 = _tmp;
    if (_p$2 === undefined) {
      break;
    } else {
      const _p$3 = _p$2;
      const _p$4 = _p$3;
      const _p$5 = _p$4.key;
      const _p$6 = _p$4.value;
      const _p$7 = _p$4.next;
      const _tmp$2 = _M0MPB3Map3getGsRPB3MapGssEE(merged, _p$5);
      const _p$8 = [];
      const _p$9 = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_tmp$2, _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_p$8, 0, 0), undefined));
      _M0MPB3Map3setGsRPB3MapGssEE(merged, _p$5, _M0FP315Steve_2dStrange8moonmjcf8compiler12merge__attrs(_p$9, _p$6));
      _tmp = _p$7;
      continue;
    }
  }
  const _p$2 = node.class_name;
  const _p$3 = "";
  if (!(_p$2 === _p$3)) {
    _M0MPB3Map3setGsRPB3MapGsRPB3MapGssEEE(table.classes, node.class_name, merged);
  }
  const _bind = node.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      _M0FP315Steve_2dStrange8moonmjcf8compiler23register__default__tree(table, child, merged);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler21build__default__table(raw) {
  const _bind = [];
  const _bind$2 = _M0MPB3Map3MapGsRPB3MapGsRPB3MapGssEEE(new _M0TPB9ArrayViewGUsRPB3MapGsRPB3MapGssEEEE(_bind, 0, 0), undefined);
  const table = new _M0TP315Steve_2dStrange8moonmjcf8compiler12DefaultTable(_bind$2);
  const _bind$3 = [];
  const empty = _M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind$3, 0, 0), undefined);
  const _bind$4 = raw.defaults;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$5) {
      const d = _bind$6[_];
      const parent = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGsRPB3MapGsRPB3MapGssEEE(_bind$2, "main"), empty);
      _M0FP315Steve_2dStrange8moonmjcf8compiler23register__default__tree(table, d, parent);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MPB3Map8containsGsRPB3MapGsRPB3MapGssEEE(_bind$2, "main")) {
    const _bind$7 = [];
    _M0MPB3Map3setGsRPB3MapGsRPB3MapGssEEE(_bind$2, "main", _M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind$7, 0, 0), undefined));
  }
  return table;
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(self, class_name, tag, node) {
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "class");
  let cls;
  if (_bind === undefined) {
    cls = class_name;
  } else {
    const _Some = _bind;
    cls = _Some;
  }
  const _bind$2 = _M0MPB3Map3getGsRPB3MapGsRPB3MapGssEEE(self.classes, cls);
  let base;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPB3Map3getGsRPB3MapGsRPB3MapGssEEE(self.classes, "main");
    if (_bind$3 === undefined) {
      const _bind$4 = [];
      base = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$4, 0, 0), undefined);
    } else {
      const _Some = _bind$3;
      const _tag_map = _Some;
      const _tmp = _M0MPB3Map3getGsRPB3MapGssEE(_tag_map, tag);
      const _bind$4 = [];
      base = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_tmp, _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$4, 0, 0), undefined));
    }
  } else {
    const _Some = _bind$2;
    const _tag_map = _Some;
    const _tmp = _M0MPB3Map3getGsRPB3MapGssEE(_tag_map, tag);
    const _bind$3 = [];
    base = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_tmp, _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$3, 0, 0), undefined));
  }
  return _M0FP315Steve_2dStrange8moonmjcf8compiler12merge__attrs(base, node.attrs);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(s, span, label) {
  let vals;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(s);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        vals = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid float vector for ${label}: ${s}`, span));
  }
  if (vals.len !== 3) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`${label} expects 3 numbers, got ${_M0MPC13int3Int18to__string_2einner(vals.len, 10)}`, span));
  }
  if (0 >= vals.len) {
    $panic();
  }
  const _tmp = vals.buf[0];
  if (1 >= vals.len) {
    $panic();
  }
  const _tmp$2 = vals.buf[1];
  if (2 >= vals.len) {
    $panic();
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, _tmp$2, vals.buf[2]));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(s, span, label) {
  let _try_err;
  _L: {
    const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(s);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_tmp);
  }
  return new _M0DTPC16result6ResultGdRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid number for ${label}: ${s}`, span));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler16parse__int__attr(s, span, label) {
  let vals;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml11parse__ints(s);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        vals = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid integer for ${label}: ${s}`, span));
  }
  if (vals.len !== 1) {
    return new _M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`${label} expects 1 integer`, span));
  }
  if (0 >= vals.len) {
    $panic();
  }
  return new _M0DTPC16result6ResultGiRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(vals.buf[0]);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__bool__attr(s, span, label) {
  let _try_err;
  _L: {
    const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml17parse__bool__mjcf(s);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_tmp);
  }
  return new _M0DTPC16result6ResultGbRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid boolean for ${label}: ${s}`, span));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler25compile__compiler__config(raw) {
  const d = _M0MP315Steve_2dStrange8moonmjcf5model14CompilerConfig7defaultN6recordS3505;
  const _bind = raw.compiler;
  let node;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(d);
  } else {
    const _Some = _bind;
    node = _Some;
  }
  const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "coordinate");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _coord = _Some;
    if (_coord === "global") {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig("coordinate=\"global\" was removed in modern MuJoCo (4.x); convert body/joint coordinates to coordinate=\"local\"", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "coordinate")));
    } else {
      const _p = "local";
      if (!(_coord === _p)) {
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`invalid compiler coordinate value: ${_coord}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "coordinate")));
      }
    }
  }
  let angle;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "angle");
      if (_bind$3 === undefined) {
        break _L$2;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        switch (_x) {
          case "degree": {
            break _L$2;
          }
          case "radian": {
            angle = 1;
            break;
          }
          default: {
            return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`invalid compiler angle: ${_x}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "angle")));
          }
        }
      }
      break _L;
    }
    angle = 0;
  }
  const eulerseq = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "eulerseq"), d.eulerseq);
  const seq_chars = _M0MPC16string6String9to__array(eulerseq);
  if (seq_chars.len !== 3) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`compiler eulerseq must have 3 axes, got: ${eulerseq}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "eulerseq")));
  }
  const _bind$3 = seq_chars.len;
  const _bind$4 = seq_chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const c = _bind$4[_];
      switch (c) {
        case 120: {
          break;
        }
        case 121: {
          break;
        }
        case 122: {
          break;
        }
        case 88: {
          break;
        }
        case 89: {
          break;
        }
        case 90: {
          break;
        }
        default: {
          return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`invalid axis in compiler eulerseq: ${eulerseq}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "eulerseq")));
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "autolimits");
  let autolimits;
  if (_bind$5 === undefined) {
    autolimits = d.autolimits;
  } else {
    const _Some = _bind$5;
    const _s = _Some;
    const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__bool__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "autolimits"), "autolimits");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      autolimits = _ok._0;
    } else {
      return _bind$6;
    }
  }
  let inertiafromgeom;
  _L$2: {
    _L$3: {
      const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "inertiafromgeom");
      if (_bind$6 === undefined) {
        break _L$3;
      } else {
        const _Some = _bind$6;
        const _x = _Some;
        switch (_x) {
          case "auto": {
            break _L$3;
          }
          case "true": {
            inertiafromgeom = 1;
            break;
          }
          case "false": {
            inertiafromgeom = 2;
            break;
          }
          default: {
            return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`invalid inertiafromgeom: ${_x}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "inertiafromgeom")));
          }
        }
      }
      break _L$2;
    }
    inertiafromgeom = 0;
  }
  let igr_min;
  let igr_max;
  _L$3: {
    const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "inertiagrouprange");
    if (_bind$6 === undefined) {
      igr_min = d.inertiagrouprange_min;
      igr_max = d.inertiagrouprange_max;
      break _L$3;
    } else {
      const _Some = _bind$6;
      const _s = _Some;
      let vals;
      let _try_err;
      _L$4: {
        _L$5: {
          const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf3xml11parse__ints(_s);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            vals = _ok._0;
          } else {
            const _err = _bind$7;
            _try_err = _err._0;
            break _L$5;
          }
          break _L$4;
        }
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig(`invalid inertiagrouprange: ${_s}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "inertiagrouprange")));
      }
      if (vals.len !== 2) {
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error68Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidConfig("inertiagrouprange expects 2 integers", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "inertiagrouprange")));
      }
      if (0 >= vals.len) {
        $panic();
      }
      const _tmp$2 = vals.buf[0];
      if (1 >= vals.len) {
        $panic();
      }
      igr_min = _tmp$2;
      igr_max = vals.buf[1];
      break _L$3;
    }
  }
  const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "boundmass");
  let boundmass;
  if (_bind$6 === undefined) {
    boundmass = d.boundmass;
  } else {
    const _Some = _bind$6;
    const _s = _Some;
    const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "boundmass"), "boundmass");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      boundmass = _ok._0;
    } else {
      return _bind$7;
    }
  }
  const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "boundinertia");
  let boundinertia;
  if (_bind$7 === undefined) {
    boundinertia = d.boundinertia;
  } else {
    const _Some = _bind$7;
    const _s = _Some;
    const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "boundinertia"), "boundinertia");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      boundinertia = _ok._0;
    } else {
      return _bind$8;
    }
  }
  const _bind$8 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "balanceinertia");
  let balanceinertia;
  if (_bind$8 === undefined) {
    balanceinertia = d.balanceinertia;
  } else {
    const _Some = _bind$8;
    const _s = _Some;
    const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__bool__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "balanceinertia"), "balanceinertia");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      balanceinertia = _ok._0;
    } else {
      return _bind$9;
    }
  }
  const meshdir = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "meshdir"), "");
  const texturedir = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "texturedir"), "");
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model14CompilerConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf5model14CompilerConfig(angle, eulerseq, autolimits, inertiafromgeom, igr_min, igr_max, boundmass, boundinertia, balanceinertia, meshdir, texturedir));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler23compile__option__config(raw) {
  const d = _M0MP315Steve_2dStrange8moonmjcf5model12OptionConfig7default();
  const _bind = raw.option;
  let node;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(d);
  } else {
    const _Some = _bind;
    node = _Some;
  }
  const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "timestep");
  let timestep;
  if (_bind$2 === undefined) {
    timestep = d.timestep;
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "timestep"), "timestep");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      timestep = _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "gravity");
  let gravity;
  if (_bind$3 === undefined) {
    gravity = d.gravity;
  } else {
    const _Some = _bind$3;
    const _s = _Some;
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "gravity"), "gravity");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      gravity = _ok._0;
    } else {
      return _bind$4;
    }
  }
  const integrator = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "integrator"), d.integrator);
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model12OptionConfigRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf5model12OptionConfig(timestep, gravity, integrator));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(attrs, authored, cfg) {
  let authored_count = 0;
  if (_M0MPB3Map8containsGssE(authored.attrs, "quat")) {
    authored_count = authored_count + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(authored.attrs, "axisangle")) {
    authored_count = authored_count + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(authored.attrs, "euler")) {
    authored_count = authored_count + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(authored.attrs, "xyaxes")) {
    authored_count = authored_count + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(authored.attrs, "zaxis")) {
    authored_count = authored_count + 1 | 0;
  }
  if (authored_count > 1) {
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`element <${authored.tag}> specifies multiple conflicting orientation attributes`, authored.span));
  }
  const is_deg = _M0IP315Steve_2dStrange8moonmjcf5model9AngleUnitPB2Eq5equal(cfg.angle, 0);
  const _bind = _M0MPB3Map3getGssE(attrs, "quat");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(authored, "quat");
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          v = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid quat: ${_s}`, sp));
    }
    if (v.len !== 4) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("quat expects 4 numbers (w x y z)", sp));
    }
    if (0 >= v.len) {
      $panic();
    }
    const _tmp = v.buf[0];
    if (1 >= v.len) {
      $panic();
    }
    const _tmp$2 = v.buf[1];
    if (2 >= v.len) {
      $panic();
    }
    const _tmp$3 = v.buf[2];
    if (3 >= v.len) {
      $panic();
    }
    const q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(_tmp, _tmp$2, _tmp$3, v.buf[3]);
    if (_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8norm__sq(q) < 1e-20) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("quat cannot be zero", sp));
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(q));
  }
  const _bind$2 = _M0MPB3Map3getGssE(attrs, "axisangle");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(authored, "axisangle");
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid axisangle: ${_s}`, sp));
    }
    if (v.len !== 4) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("axisangle expects 4 numbers (ax ay az angle)", sp));
    }
    if (0 >= v.len) {
      $panic();
    }
    const _tmp = v.buf[0];
    if (1 >= v.len) {
      $panic();
    }
    const _tmp$2 = v.buf[1];
    if (2 >= v.len) {
      $panic();
    }
    const ax = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, _tmp$2, v.buf[2]);
    if (_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(ax) < 1e-20) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("axisangle axis cannot be zero", sp));
    }
    let rad;
    if (is_deg) {
      if (3 >= v.len) {
        $panic();
      }
      const _p = v.buf[3];
      rad = _p * 0.0174532925199432955;
    } else {
      if (3 >= v.len) {
        $panic();
      }
      rad = v.buf[3];
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(ax, rad));
  }
  const _bind$3 = _M0MPB3Map3getGssE(attrs, "euler");
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(authored, "euler");
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, sp, "euler");
    let v;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v = _ok._0;
    } else {
      return _bind$4;
    }
    let _tmp;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat19from__euler_2einner(v, cfg.eulerseq, is_deg);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("failed to evaluate euler angles", sp));
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_tmp);
  }
  const _bind$4 = _M0MPB3Map3getGssE(attrs, "xyaxes");
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(authored, "xyaxes");
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid xyaxes: ${_s}`, sp));
    }
    if (v.len !== 6) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("xyaxes expects 6 numbers", sp));
    }
    let _tmp;
    let _try_err$2;
    _L$2: {
      _L$3: {
        if (0 >= v.len) {
          $panic();
        }
        const _tmp$2 = v.buf[0];
        if (1 >= v.len) {
          $panic();
        }
        const _tmp$3 = v.buf[1];
        if (2 >= v.len) {
          $panic();
        }
        const _tmp$4 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$2, _tmp$3, v.buf[2]);
        if (3 >= v.len) {
          $panic();
        }
        const _tmp$5 = v.buf[3];
        if (4 >= v.len) {
          $panic();
        }
        const _tmp$6 = v.buf[4];
        if (5 >= v.len) {
          $panic();
        }
        const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat12from__xyaxes(_tmp$4, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$5, _tmp$6, v.buf[5]));
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("degenerate xyaxes vectors", sp));
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_tmp);
  }
  const _bind$5 = _M0MPB3Map3getGssE(attrs, "zaxis");
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(authored, "zaxis");
    const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, sp, "zaxis");
    let v;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v = _ok._0;
    } else {
      return _bind$6;
    }
    if (_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(v) < 1e-20) {
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("zaxis cannot be zero", sp));
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11from__zaxis(v));
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__geom__size(kind, raw_size, fromto_hl, span) {
  if (fromto_hl.$tag === 1) {
    const _Some = fromto_hl;
    const _hl = _Some._0;
    let r;
    if (raw_size.len >= 1) {
      if (0 >= raw_size.len) {
        $panic();
      }
      r = raw_size.buf[0];
    } else {
      r = 0;
    }
    _L: {
      _L$2: {
        switch (kind) {
          case 2: {
            break _L$2;
          }
          case 4: {
            break _L$2;
          }
          case 5: {
            break _L;
          }
          case 3: {
            break _L;
          }
          default: {
            return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(r, _hl, 0));
          }
        }
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(r, _hl, 0));
    }
    let r2;
    if (raw_size.len >= 2) {
      if (1 >= raw_size.len) {
        $panic();
      }
      r2 = raw_size.buf[1];
    } else {
      r2 = r;
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(r, r2, _hl));
  } else {
    _L: {
      _L$2: {
        _L$3: {
          switch (kind) {
            case 1: {
              if (raw_size.len < 1) {
                return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("sphere geom requires size", span));
              }
              if (0 >= raw_size.len) {
                $panic();
              }
              return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(raw_size.buf[0], 0, 0));
            }
            case 2: {
              break _L$3;
            }
            case 4: {
              break _L$3;
            }
            case 5: {
              break _L$2;
            }
            case 3: {
              break _L$2;
            }
            case 0: {
              let sx;
              if (raw_size.len >= 1) {
                if (0 >= raw_size.len) {
                  $panic();
                }
                sx = raw_size.buf[0];
              } else {
                sx = 0;
              }
              let sy;
              if (raw_size.len >= 2) {
                if (1 >= raw_size.len) {
                  $panic();
                }
                sy = raw_size.buf[1];
              } else {
                sy = 0;
              }
              let sz;
              if (raw_size.len >= 3) {
                if (2 >= raw_size.len) {
                  $panic();
                }
                sz = raw_size.buf[2];
              } else {
                sz = 0;
              }
              return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(sx, sy, sz));
            }
            case 6: {
              break _L;
            }
            default: {
              break _L;
            }
          }
        }
        if (raw_size.len < 2) {
          return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("capsule/cylinder geom without fromto requires 2 size values (radius, half-length)", span));
        }
        if (0 >= raw_size.len) {
          $panic();
        }
        const _tmp = raw_size.buf[0];
        if (1 >= raw_size.len) {
          $panic();
        }
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, raw_size.buf[1], 0));
      }
      if (raw_size.len < 3) {
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("box/ellipsoid geom without fromto requires 3 size values", span));
      }
      if (0 >= raw_size.len) {
        $panic();
      }
      const _tmp = raw_size.buf[0];
      if (1 >= raw_size.len) {
        $panic();
      }
      const _tmp$2 = raw_size.buf[1];
      if (2 >= raw_size.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, _tmp$2, raw_size.buf[2]));
    }
    let sx;
    if (raw_size.len >= 1) {
      if (0 >= raw_size.len) {
        $panic();
      }
      sx = raw_size.buf[0];
    } else {
      sx = 0;
    }
    let sy;
    if (raw_size.len >= 2) {
      if (1 >= raw_size.len) {
        $panic();
      }
      sy = raw_size.buf[1];
    } else {
      sy = 0;
    }
    let sz;
    if (raw_size.len >= 3) {
      if (2 >= raw_size.len) {
        $panic();
      }
      sz = raw_size.buf[2];
    } else {
      sz = 0;
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(sx, sy, sz));
  }
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__geom(self, node, body_id, active_class, frame_tf) {
  const attrs = _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(self.defaults, active_class, "geom", node);
  const type_str = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "type"), "sphere");
  let kind;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind5parse(type_str);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        kind = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`unknown geom type: ${type_str}`, node.span));
  }
  const _bind = _M0MPB3Map3getGssE(attrs, "size");
  let raw_size;
  if (_bind === undefined) {
    raw_size = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _Some = _bind;
    const _s = _Some;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          raw_size = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid geom size: ${_s}`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "size")));
    }
  }
  let local_pos;
  let local_quat;
  let fromto_hl;
  _L$2: {
    const _bind$2 = _M0MPB3Map3getGssE(attrs, "fromto");
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPB3Map3getGssE(attrs, "pos");
      let pos;
      if (_bind$3 === undefined) {
        pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
      } else {
        const _Some = _bind$3;
        const _s = _Some;
        const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "pos"), "geom pos");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          pos = _ok._0;
        } else {
          return _bind$4;
        }
      }
      const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(attrs, node, self.cfg);
      let quat;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        quat = _ok._0;
      } else {
        return _bind$4;
      }
      local_pos = pos;
      local_quat = quat;
      fromto_hl = _M0DTPC16option6OptionGdE4None__;
      break _L$2;
    } else {
      const _Some = _bind$2;
      const _ft_s = _Some;
      const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "fromto");
      let vals;
      let _try_err$2;
      _L$3: {
        _L$4: {
          const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_ft_s);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            vals = _ok._0;
          } else {
            const _err = _bind$3;
            _try_err$2 = _err._0;
            break _L$4;
          }
          break _L$3;
        }
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid fromto: ${_ft_s}`, sp));
      }
      if (vals.len !== 6) {
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("fromto expects 6 numbers", sp));
      }
      let _bind$3;
      let _try_err$3;
      _L$4: {
        _L$5: {
          if (0 >= vals.len) {
            $panic();
          }
          const _tmp = vals.buf[0];
          if (1 >= vals.len) {
            $panic();
          }
          const _tmp$2 = vals.buf[1];
          if (2 >= vals.len) {
            $panic();
          }
          const _tmp$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, _tmp$2, vals.buf[2]);
          if (3 >= vals.len) {
            $panic();
          }
          const _tmp$4 = vals.buf[3];
          if (4 >= vals.len) {
            $panic();
          }
          const _tmp$5 = vals.buf[4];
          if (5 >= vals.len) {
            $panic();
          }
          const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf6math3d12fromto__pose(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$4, _tmp$5, vals.buf[5]));
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$3 = _ok._0;
          } else {
            const _err = _bind$4;
            _try_err$3 = _err._0;
            break _L$5;
          }
          break _L$4;
        }
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("fromto endpoints cannot coincide", sp));
      }
      const _mid = _bind$3._0;
      const _q = _bind$3._1;
      const _hl = _bind$3._2;
      local_pos = _mid;
      local_quat = _q;
      fromto_hl = new _M0DTPC16option6OptionGdE4Some(_hl);
      break _L$2;
    }
  }
  const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__geom__size(kind, raw_size, fromto_hl, node.span);
  let size;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    size = _ok._0;
  } else {
    return _bind$2;
  }
  const tf = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform7compose(frame_tf, _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform3new(local_pos, local_quat));
  const _bind$3 = _M0MPB3Map3getGssE(attrs, "density");
  let density;
  if (_bind$3 === undefined) {
    density = 1000;
  } else {
    const _Some = _bind$3;
    const _s = _Some;
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "density"), "density");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      density = _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _bind$4 = _M0MPB3Map3getGssE(attrs, "mass");
  let explicit_mass;
  if (_bind$4 === undefined) {
    explicit_mass = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = _bind$4;
    const _s = _Some;
    const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "mass"), "mass");
    let _tmp;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp = _ok._0;
    } else {
      return _bind$5;
    }
    explicit_mass = new _M0DTPC16option6OptionGdE4Some(_tmp);
  }
  const _bind$5 = _M0MPB3Map3getGssE(attrs, "group");
  let group;
  if (_bind$5 === undefined) {
    group = 0;
  } else {
    const _Some = _bind$5;
    const _s = _Some;
    const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8compiler16parse__int__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "group"), "group");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      group = _ok._0;
    } else {
      return _bind$6;
    }
  }
  const _bind$6 = _M0MPB3Map3getGssE(attrs, "contype");
  let contype;
  if (_bind$6 === undefined) {
    contype = 1;
  } else {
    const _Some = _bind$6;
    const _s = _Some;
    const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf8compiler16parse__int__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "contype"), "contype");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      contype = _ok._0;
    } else {
      return _bind$7;
    }
  }
  const _bind$7 = _M0MPB3Map3getGssE(attrs, "conaffinity");
  let conaffinity;
  if (_bind$7 === undefined) {
    conaffinity = 1;
  } else {
    const _Some = _bind$7;
    const _s = _Some;
    const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf8compiler16parse__int__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "conaffinity"), "conaffinity");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      conaffinity = _ok._0;
    } else {
      return _bind$8;
    }
  }
  const _bind$8 = _M0MPB3Map3getGssE(attrs, "rgba");
  let rgba;
  if (_bind$8 === undefined) {
    rgba = new _M0TPB5ArrayGdE([0.5, 0.5, 0.5, 1], 4);
  } else {
    const _Some = _bind$8;
    const _s = _Some;
    let _try_err$2;
    _L$3: {
      _L$4: {
        const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          rgba = _ok._0;
        } else {
          const _err = _bind$9;
          _try_err$2 = _err._0;
          break _L$4;
        }
        break _L$3;
      }
      rgba = new _M0TPB5ArrayGdE([0.5, 0.5, 0.5, 1], 4);
    }
  }
  const id = self.geoms.len;
  const name = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "name"), "");
  const geom = new _M0TP315Steve_2dStrange8moonmjcf5model7GeomDef(id, name, body_id, kind, tf.pos, tf.quat, size, density, explicit_mass, group, contype, conaffinity, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "mesh"), ""), _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "material"), ""), rgba, node.span);
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self.geoms, geom);
  const _p = "";
  if (!(name === _p)) {
    _M0MPB3Map3setGsiE(self.geom_by_name, name, id);
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7GeomDefRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(geom);
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__site(self, node, body_id, active_class, frame_tf) {
  const attrs = _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(self.defaults, active_class, "site", node);
  const type_str = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "type"), "sphere");
  let kind;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind5parse(type_str);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        kind = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    kind = 1;
  }
  const _bind = _M0MPB3Map3getGssE(attrs, "size");
  let raw_size;
  if (_bind === undefined) {
    raw_size = new _M0TPB5ArrayGdE([0.005], 1);
  } else {
    const _Some = _bind;
    const _s = _Some;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          raw_size = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      raw_size = new _M0TPB5ArrayGdE([0.005], 1);
    }
  }
  let local_pos;
  let local_quat;
  let fromto_hl;
  _L$2: {
    const _bind$2 = _M0MPB3Map3getGssE(attrs, "fromto");
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPB3Map3getGssE(attrs, "pos");
      let pos;
      if (_bind$3 === undefined) {
        pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
      } else {
        const _Some = _bind$3;
        const _s = _Some;
        const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "pos"), "site pos");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          pos = _ok._0;
        } else {
          return _bind$4;
        }
      }
      const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(attrs, node, self.cfg);
      let quat;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        quat = _ok._0;
      } else {
        return _bind$4;
      }
      local_pos = pos;
      local_quat = quat;
      fromto_hl = _M0DTPC16option6OptionGdE4None__;
      break _L$2;
    } else {
      const _Some = _bind$2;
      const _ft_s = _Some;
      let vals;
      let _try_err$2;
      _L$3: {
        _L$4: {
          const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_ft_s);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            vals = _ok._0;
          } else {
            const _err = _bind$3;
            _try_err$2 = _err._0;
            break _L$4;
          }
          break _L$3;
        }
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid site fromto: ${_ft_s}`, node.span));
      }
      if (vals.len !== 6) {
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("site fromto expects 6 numbers", node.span));
      }
      let _bind$3;
      let _try_err$3;
      _L$4: {
        _L$5: {
          if (0 >= vals.len) {
            $panic();
          }
          const _tmp = vals.buf[0];
          if (1 >= vals.len) {
            $panic();
          }
          const _tmp$2 = vals.buf[1];
          if (2 >= vals.len) {
            $panic();
          }
          const _tmp$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp, _tmp$2, vals.buf[2]);
          if (3 >= vals.len) {
            $panic();
          }
          const _tmp$4 = vals.buf[3];
          if (4 >= vals.len) {
            $panic();
          }
          const _tmp$5 = vals.buf[4];
          if (5 >= vals.len) {
            $panic();
          }
          const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf6math3d12fromto__pose(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$4, _tmp$5, vals.buf[5]));
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$3 = _ok._0;
          } else {
            const _err = _bind$4;
            _try_err$3 = _err._0;
            break _L$5;
          }
          break _L$4;
        }
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("site fromto endpoints coincide", node.span));
      }
      const _mid = _bind$3._0;
      const _q = _bind$3._1;
      const _hl = _bind$3._2;
      local_pos = _mid;
      local_quat = _q;
      fromto_hl = new _M0DTPC16option6OptionGdE4Some(_hl);
      break _L$2;
    }
  }
  let sx;
  if (raw_size.len >= 1) {
    if (0 >= raw_size.len) {
      $panic();
    }
    sx = raw_size.buf[0];
  } else {
    sx = 0.005;
  }
  let sy;
  if (fromto_hl.$tag === 1) {
    const _Some = fromto_hl;
    sy = _Some._0;
  } else {
    if (raw_size.len >= 2) {
      if (1 >= raw_size.len) {
        $panic();
      }
      sy = raw_size.buf[1];
    } else {
      sy = sx;
    }
  }
  let sz;
  if (raw_size.len >= 3) {
    if (2 >= raw_size.len) {
      $panic();
    }
    sz = raw_size.buf[2];
  } else {
    sz = sx;
  }
  const tf = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform7compose(frame_tf, _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform3new(local_pos, local_quat));
  const _bind$2 = _M0MPB3Map3getGssE(attrs, "group");
  let group;
  if (_bind$2 === undefined) {
    group = 0;
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf8compiler16parse__int__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "group"), "site group");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      group = _ok._0;
    } else {
      return _bind$3;
    }
  }
  const id = self.sites.len;
  const name = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "name"), "");
  const site = new _M0TP315Steve_2dStrange8moonmjcf5model7SiteDef(id, name, body_id, kind, tf.pos, tf.quat, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(sx, sy, sz), group, node.span);
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self.sites, site);
  const _p = "";
  if (!(name === _p)) {
    _M0MPB3Map3setGsiE(self.site_by_name, name, id);
  }
  return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(undefined);
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState14compile__joint(self, node, body_id, body_parent_id, body_pos, body_quat, active_class, frame_tf, is_freejoint_tag) {
  const attrs = is_freejoint_tag ? node.attrs : _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(self.defaults, active_class, "joint", node);
  let jtype;
  if (is_freejoint_tag) {
    jtype = 0;
  } else {
    const _bind = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "type"), "hinge");
    switch (_bind) {
      case "free": {
        jtype = 0;
        break;
      }
      case "ball": {
        jtype = 1;
        break;
      }
      case "slide": {
        jtype = 2;
        break;
      }
      case "hinge": {
        jtype = 3;
        break;
      }
      default: {
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`unknown joint type: ${_bind}`, node.span));
      }
    }
  }
  if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 0) && body_parent_id !== 0) {
    return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error70Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidTopology("free joint must be on a direct child of <worldbody>", node.span));
  }
  const is_deg = _M0IP315Steve_2dStrange8moonmjcf5model9AngleUnitPB2Eq5equal(self.cfg.angle, 0);
  const _bind = _M0MPB3Map3getGssE(attrs, "pos");
  let raw_pos;
  if (_bind === undefined) {
    raw_pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
  } else {
    const _Some = _bind;
    const _s = _Some;
    const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "pos"), "joint pos");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      raw_pos = _ok._0;
    } else {
      return _bind$2;
    }
  }
  const _bind$2 = _M0MPB3Map3getGssE(attrs, "axis");
  let raw_axis;
  if (_bind$2 === undefined) {
    raw_axis = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188;
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "axis"), "joint axis");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      raw_axis = _ok._0;
    } else {
      return _bind$3;
    }
  }
  const axis_n = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(raw_axis);
  if (_M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf5model9JointTypeE(jtype, 0) && (_M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf5model9JointTypeE(jtype, 1) && axis_n < 1e-12)) {
    return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("joint axis cannot be zero", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "axis")));
  }
  const pos = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform12apply__point(frame_tf, raw_pos);
  const axis = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform10apply__dir(frame_tf, axis_n < 1e-12 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188 : _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(raw_axis, 1 / axis_n));
  let has_range;
  let rmin_raw;
  let rmax_raw;
  _L: {
    const _bind$3 = _M0MPB3Map3getGssE(attrs, "range");
    if (_bind$3 === undefined) {
      has_range = false;
      rmin_raw = 0;
      rmax_raw = 0;
      break _L;
    } else {
      const _Some = _bind$3;
      const _s = _Some;
      const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "range");
      let vals;
      let _try_err;
      _L$2: {
        _L$3: {
          const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            vals = _ok._0;
          } else {
            const _err = _bind$4;
            _try_err = _err._0;
            break _L$3;
          }
          break _L$2;
        }
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid joint range: ${_s}`, sp));
      }
      if (vals.len !== 2) {
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("joint range expects 2 numbers", sp));
      }
      if (0 >= vals.len) {
        $panic();
      }
      const _tmp = vals.buf[0];
      if (1 >= vals.len) {
        $panic();
      }
      has_range = true;
      rmin_raw = _tmp;
      rmax_raw = vals.buf[1];
      break _L;
    }
  }
  let limited;
  if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 0)) {
    limited = false;
  } else {
    const _bind$3 = _M0MPB3Map3getGssE(attrs, "limited");
    if (_bind$3 === undefined) {
      limited = self.cfg.autolimits && (has_range && rmin_raw < rmax_raw);
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      if (_x === "auto") {
        limited = has_range && rmin_raw < rmax_raw;
      } else {
        const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler17parse__bool__attr(_x, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "limited"), "limited");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          limited = _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
  }
  const angular = _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 1);
  const range_min = angular && is_deg ? rmin_raw * 0.0174532925199432955 : rmin_raw;
  const range_max = angular && is_deg ? rmax_raw * 0.0174532925199432955 : rmax_raw;
  const _bind$3 = _M0MPB3Map3getGssE(attrs, "ref");
  let ref_raw;
  if (_bind$3 === undefined) {
    ref_raw = 0;
  } else {
    const _Some = _bind$3;
    const _s = _Some;
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "ref"), "ref");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      ref_raw = _ok._0;
    } else {
      return _bind$4;
    }
  }
  const ref_val = _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 3) && is_deg ? ref_raw * 0.0174532925199432955 : ref_raw;
  const _bind$4 = _M0MPB3Map3getGssE(attrs, "springref");
  let springref_raw;
  if (_bind$4 === undefined) {
    springref_raw = ref_raw;
  } else {
    const _Some = _bind$4;
    const _s = _Some;
    const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "springref"), "springref");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      springref_raw = _ok._0;
    } else {
      return _bind$5;
    }
  }
  const springref = _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(jtype, 3) && is_deg ? springref_raw * 0.0174532925199432955 : springref_raw;
  const _bind$5 = _M0MPB3Map3getGssE(attrs, "damping");
  let damping;
  if (_bind$5 === undefined) {
    damping = 0;
  } else {
    const _Some = _bind$5;
    const _s = _Some;
    const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "damping"), "damping");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      damping = _ok._0;
    } else {
      return _bind$6;
    }
  }
  const _bind$6 = _M0MPB3Map3getGssE(attrs, "stiffness");
  let stiffness;
  if (_bind$6 === undefined) {
    stiffness = 0;
  } else {
    const _Some = _bind$6;
    const _s = _Some;
    const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "stiffness"), "stiffness");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      stiffness = _ok._0;
    } else {
      return _bind$7;
    }
  }
  const _bind$7 = _M0MPB3Map3getGssE(attrs, "armature");
  let armature;
  if (_bind$7 === undefined) {
    armature = 0;
  } else {
    const _Some = _bind$7;
    const _s = _Some;
    const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "armature"), "armature");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      armature = _ok._0;
    } else {
      return _bind$8;
    }
  }
  const id = self.joints.len;
  const qpos_adr = self.nq;
  const dof_adr = self.nv;
  self.nq = self.nq + _M0MP315Steve_2dStrange8moonmjcf5model9JointType2nq(jtype) | 0;
  self.nv = self.nv + _M0MP315Steve_2dStrange8moonmjcf5model9JointType2nv(jtype) | 0;
  _L$2: {
    _L$3: {
      switch (jtype) {
        case 0: {
          _M0MPC15array5Array4pushGdE(self.qpos0, body_pos.x);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_pos.y);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_pos.z);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_quat.w);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_quat.x);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_quat.y);
          _M0MPC15array5Array4pushGdE(self.qpos0, body_quat.z);
          break;
        }
        case 1: {
          _M0MPC15array5Array4pushGdE(self.qpos0, 1);
          _M0MPC15array5Array4pushGdE(self.qpos0, 0);
          _M0MPC15array5Array4pushGdE(self.qpos0, 0);
          _M0MPC15array5Array4pushGdE(self.qpos0, 0);
          break;
        }
        case 3: {
          break _L$3;
        }
        default: {
          break _L$3;
        }
      }
      break _L$2;
    }
    _M0MPC15array5Array4pushGdE(self.qpos0, ref_val);
  }
  const name = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "name"), "");
  const jdef = new _M0TP315Steve_2dStrange8moonmjcf5model8JointDef(id, name, body_id, jtype, qpos_adr, dof_adr, pos, axis, limited, range_min, range_max, ref_val, springref, damping, stiffness, armature, node.span);
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self.joints, jdef);
  const _p = "";
  if (!(name === _p)) {
    _M0MPB3Map3setGsiE(self.joint_by_name, name, id);
  }
  return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler25parse__explicit__inertial(node, cfg) {
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "mass");
  let mass;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("<inertial> missing 'mass'", node.span));
  } else {
    const _Some = _bind;
    const _s = _Some;
    const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler19parse__double__attr(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "mass"), "inertial mass");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      mass = _ok._0;
    } else {
      return _bind$2;
    }
  }
  const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "pos");
  let pos;
  if (_bind$2 === undefined) {
    pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "pos"), "inertial pos");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      pos = _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "fullinertia");
  if (_bind$3 === undefined) {
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(node.attrs, node, cfg);
    let quat;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      quat = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "diaginertia");
    let diag;
    if (_bind$5 === undefined) {
      diag = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
    } else {
      const _Some = _bind$5;
      const _ds = _Some;
      const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_ds, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "diaginertia"), "diaginertia");
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        diag = _ok._0;
      } else {
        return _bind$6;
      }
    }
    const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf7inertia22apply__inertia__bounds(mass, diag, cfg.boundmass, cfg.boundinertia, cfg.balanceinertia);
    const _m2 = _bind$6._0;
    const _d2 = _bind$6._1;
    return new _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok({ _0: _m2, _1: pos, _2: quat, _3: _d2 });
  } else {
    const _Some = _bind$3;
    const _fi_s = _Some;
    const sp = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "fullinertia");
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_fi_s);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          v = _ok._0;
        } else {
          const _err = _bind$4;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute(`invalid fullinertia: ${_fi_s}`, sp));
    }
    if (v.len !== 6) {
      return new _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error71Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidAttribute("fullinertia expects 6 numbers", sp));
    }
    if (0 >= v.len) {
      $panic();
    }
    const _tmp = v.buf[0];
    if (1 >= v.len) {
      $panic();
    }
    const _tmp$2 = v.buf[1];
    if (2 >= v.len) {
      $panic();
    }
    const _tmp$3 = v.buf[2];
    if (3 >= v.len) {
      $panic();
    }
    const _tmp$4 = v.buf[3];
    if (4 >= v.len) {
      $panic();
    }
    const _tmp$5 = v.buf[4];
    if (5 >= v.len) {
      $panic();
    }
    const sym = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat315from__symmetric(_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, v.buf[5]);
    const eig = _M0FP315Steve_2dStrange8moonmjcf6math3d19jacobi__eigen__sym3(sym);
    const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf7inertia22apply__inertia__bounds(mass, eig.values, cfg.boundmass, cfg.boundinertia, cfg.balanceinertia);
    const _m2 = _bind$4._0;
    const _d2 = _bind$4._1;
    return new _M0DTPC16result6ResultGUdRP315Steve_2dStrange8moonmjcf6math3d4Vec3RP315Steve_2dStrange8moonmjcf6math3d4QuatRP315Steve_2dStrange8moonmjcf6math3d4Vec3ERP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok({ _0: _m2, _1: pos, _2: eig.quat, _3: _d2 });
  }
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState23collect__body__contents(self, children, body_id, parent_id, body_pos, body_quat, active_class, frame_tf, body_geoms, explicit_inertial, sub_bodies) {
  const _bind = children.len;
  const _bind$2 = children.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ch = _bind$2[_];
      const _bind$3 = ch.tag;
      switch (_bind$3) {
        case "frame": {
          const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "pos");
          let f_pos;
          if (_bind$4 === undefined) {
            f_pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
          } else {
            const _Some = _bind$4;
            const _s = _Some;
            const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(ch, "pos"), "frame pos");
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              f_pos = _ok._0;
            } else {
              return _bind$5;
            }
          }
          const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(ch.attrs, ch, self.cfg);
          let f_quat;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            f_quat = _ok._0;
          } else {
            return _bind$5;
          }
          const next_tf = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform7compose(frame_tf, _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform3new(f_pos, f_quat));
          const next_cls = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "childclass"), active_class);
          const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState23collect__body__contents(self, ch.children, body_id, parent_id, body_pos, body_quat, next_cls, next_tf, body_geoms, explicit_inertial, sub_bodies);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          break;
        }
        case "joint": {
          const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState14compile__joint(self, ch, body_id, parent_id, body_pos, body_quat, active_class, frame_tf, false);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          break;
        }
        case "freejoint": {
          const _bind$8 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState14compile__joint(self, ch, body_id, parent_id, body_pos, body_quat, active_class, frame_tf, true);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          break;
        }
        case "geom": {
          const _bind$9 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__geom(self, ch, body_id, active_class, frame_tf);
          let g;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            g = _ok._0;
          } else {
            return _bind$9;
          }
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(body_geoms, g);
          break;
        }
        case "site": {
          const _bind$10 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__site(self, ch, body_id, active_class, frame_tf);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          break;
        }
        case "inertial": {
          explicit_inertial.val = ch;
          break;
        }
        case "body": {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(sub_bodies, { _0: ch, _1: active_class, _2: frame_tf });
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(undefined);
}
function _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__body(self, node, parent_id, inherited_class, frame_tf) {
  const body_id = self.bodies.len;
  const active_class = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "childclass"), inherited_class);
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "pos");
  let local_pos;
  if (_bind === undefined) {
    local_pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185;
  } else {
    const _Some = _bind;
    const _s = _Some;
    const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler11parse__vec3(_s, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "pos"), "body pos");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      local_pos = _ok._0;
    } else {
      return _bind$2;
    }
  }
  const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler20resolve__orientation(node.attrs, node, self.cfg);
  let local_quat;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    local_quat = _ok._0;
  } else {
    return _bind$2;
  }
  const tf = _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform7compose(frame_tf, _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform3new(local_pos, local_quat));
  const name = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "name"), "");
  const jnt_start = self.joints.len;
  const dof_start = self.nv;
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(self.bodies, new _M0TP315Steve_2dStrange8moonmjcf5model7BodyDef(body_id, name, parent_id, tf.pos, tf.quat, 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, jnt_start, 0, dof_start, 0, node.span));
  const _p = "";
  if (!(name === _p)) {
    _M0MPB3Map3setGsiE(self.body_by_name, name, body_id);
  }
  const body_geoms = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7GeomDefE([], 0);
  const explicit_inertial = new _M0TPC13ref3RefGORP315Steve_2dStrange8moonmjcf3ast7RawNodeE(undefined);
  const sub_bodies = new _M0TPB5ArrayGURP315Steve_2dStrange8moonmjcf3ast7RawNodesRP315Steve_2dStrange8moonmjcf6math3d9TransformEE([], 0);
  const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState23collect__body__contents(self, node.children, body_id, parent_id, tf.pos, tf.quat, active_class, _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform8identity(), body_geoms, explicit_inertial, sub_bodies);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const jnt_num = self.joints.len - jnt_start | 0;
  const dof_num = self.nv - dof_start | 0;
  let _tmp = jnt_start;
  while (true) {
    const ji = _tmp;
    if (ji < (jnt_start + jnt_num | 0)) {
      let _tmp$2;
      const _bind$4 = self.joints;
      if (ji < 0 || ji >= _bind$4.len) {
        $panic();
      }
      if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(_bind$4.buf[ji].joint_type, 0)) {
        _tmp$2 = jnt_num > 1;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$5 = self.joints;
        if (ji < 0 || ji >= _bind$5.len) {
          $panic();
        }
        return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error70Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eInvalidTopology("body with free joint cannot have additional joints", _bind$5.buf[ji].span));
      }
      _tmp = ji + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = self.cfg.inertiafromgeom;
  let use_geom_inertia;
  switch (_bind$4) {
    case 1: {
      use_geom_inertia = true;
      break;
    }
    case 2: {
      use_geom_inertia = false;
      break;
    }
    default: {
      const _bind$5 = explicit_inertial.val;
      use_geom_inertia = _bind$5 === undefined;
    }
  }
  let _bind$6;
  if (!use_geom_inertia) {
    const _bind$7 = explicit_inertial.val;
    if (_bind$7 === undefined) {
      _bind$6 = { _0: 0, _1: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _2: _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, _3: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185 };
    } else {
      const _Some = _bind$7;
      const _inode = _Some;
      const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf8compiler25parse__explicit__inertial(_inode, self.cfg);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _bind$6 = _ok._0;
      } else {
        return _bind$8;
      }
    }
  } else {
    const parts = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf6math3d13BodyMassPropsE([], 0);
    const _bind$7 = body_geoms.len;
    const _bind$8 = body_geoms.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$7) {
        const g = _bind$8[_];
        if (g.group >= self.cfg.inertiagrouprange_min && g.group <= self.cfg.inertiagrouprange_max) {
          const p = _M0FP315Steve_2dStrange8moonmjcf7inertia17geom__mass__props(g.kind, g.pos, g.quat, g.size, g.density, g.mass);
          if (p.mass > 0) {
            _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(parts, p);
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const combined = _M0FP315Steve_2dStrange8moonmjcf6math3d20combine__mass__props(parts);
    if (combined.mass > 0) {
      const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf6math3d22to__principal__inertia(combined);
      const _m0 = _bind$9._0;
      const _ip0 = _bind$9._1;
      const _iq0 = _bind$9._2;
      const _d0 = _bind$9._3;
      const _bind$10 = _M0FP315Steve_2dStrange8moonmjcf7inertia22apply__inertia__bounds(_m0, _d0, self.cfg.boundmass, self.cfg.boundinertia, self.cfg.balanceinertia);
      const _m1 = _bind$10._0;
      const _d1 = _bind$10._1;
      _bind$6 = { _0: _m1, _1: _ip0, _2: _iq0, _3: _d1 };
    } else {
      const _bind$9 = explicit_inertial.val;
      if (_bind$9 === undefined) {
        _bind$6 = { _0: 0, _1: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _2: _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, _3: _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185 };
      } else {
        const _Some = _bind$9;
        const _inode = _Some;
        const _bind$10 = _M0FP315Steve_2dStrange8moonmjcf8compiler25parse__explicit__inertial(_inode, self.cfg);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _bind$6 = _ok._0;
        } else {
          return _bind$10;
        }
      }
    }
  }
  const _mass = _bind$6._0;
  const _ipos = _bind$6._1;
  const _iquat = _bind$6._2;
  const _diag = _bind$6._3;
  const _bind$7 = self.bodies;
  const _bind$8 = new _M0TP315Steve_2dStrange8moonmjcf5model7BodyDef(body_id, name, parent_id, tf.pos, tf.quat, _mass, _ipos, _iquat, _diag, jnt_start, jnt_num, dof_start, dof_num, node.span);
  if (body_id < 0 || body_id >= _bind$7.len) {
    $panic();
  }
  _bind$7.buf[body_id] = _bind$8;
  const _bind$9 = sub_bodies.len;
  const _bind$10 = sub_bodies.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$9) {
      const item = _bind$10[_];
      const _child_node = item._0;
      const _child_cls = item._1;
      const _child_tf = item._2;
      const _bind$11 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__body(self, _child_node, body_id, _child_cls, _child_tf);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler18compile__actuators(raw, defaults, cfg) {
  const out = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11ActuatorDefE([], 0);
  const _bind = raw.actuators;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      const attrs = _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(defaults, "main", node.tag, node);
      let target_type;
      let target_name;
      _L: {
        const _bind$4 = _M0MPB3Map3getGssE(attrs, "joint");
        if (_bind$4 === undefined) {
          const _bind$5 = _M0MPB3Map3getGssE(attrs, "tendon");
          if (_bind$5 === undefined) {
            const _bind$6 = _M0MPB3Map3getGssE(attrs, "site");
            if (_bind$6 === undefined) {
              const _bind$7 = _M0MPB3Map3getGssE(attrs, "body");
              if (_bind$7 === undefined) {
                target_type = "";
                target_name = "";
                break _L;
              } else {
                const _Some = _bind$7;
                const _b = _Some;
                target_type = "body";
                target_name = _b;
                break _L;
              }
            } else {
              const _Some = _bind$6;
              const _s = _Some;
              target_type = "site";
              target_name = _s;
              break _L;
            }
          } else {
            const _Some = _bind$5;
            const _t = _Some;
            target_type = "tendon";
            target_name = _t;
            break _L;
          }
        } else {
          const _Some = _bind$4;
          const _j = _Some;
          target_type = "joint";
          target_name = _j;
          break _L;
        }
      }
      const _bind$4 = _M0MPB3Map3getGssE(attrs, "gear");
      let gear;
      if (_bind$4 === undefined) {
        gear = new _M0TPB5ArrayGdE([1], 1);
      } else {
        const _Some = _bind$4;
        const _s = _Some;
        let _try_err;
        _L$2: {
          _L$3: {
            const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              gear = _ok._0;
            } else {
              const _err = _bind$5;
              _try_err = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          gear = new _M0TPB5ArrayGdE([1], 1);
        }
      }
      let has_cr;
      let cmin;
      let cmax;
      _L$2: {
        const _bind$5 = _M0MPB3Map3getGssE(attrs, "ctrlrange");
        if (_bind$5 === undefined) {
          has_cr = false;
          cmin = 0;
          cmax = 0;
          break _L$2;
        } else {
          const _Some = _bind$5;
          const _s = _Some;
          let v;
          let _try_err;
          _L$3: {
            _L$4: {
              const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                v = _ok._0;
              } else {
                const _err = _bind$6;
                _try_err = _err._0;
                break _L$4;
              }
              break _L$3;
            }
            v = new _M0TPB5ArrayGdE([], 0);
          }
          if (v.len === 2) {
            if (0 >= v.len) {
              $panic();
            }
            const _tmp$2 = v.buf[0];
            if (1 >= v.len) {
              $panic();
            }
            has_cr = true;
            cmin = _tmp$2;
            cmax = v.buf[1];
            break _L$2;
          } else {
            has_cr = false;
            cmin = 0;
            cmax = 0;
            break _L$2;
          }
        }
      }
      let ctrl_limited;
      _L$3: {
        _L$4: {
          const _bind$5 = _M0MPB3Map3getGssE(attrs, "ctrllimited");
          if (_bind$5 === undefined) {
            break _L$4;
          } else {
            const _Some = _bind$5;
            const _x = _Some;
            switch (_x) {
              case "true": {
                ctrl_limited = true;
                break;
              }
              case "false": {
                ctrl_limited = false;
                break;
              }
              default: {
                break _L$4;
              }
            }
          }
          break _L$3;
        }
        ctrl_limited = cfg.autolimits && (has_cr && cmin < cmax);
      }
      let has_fr;
      let fmin;
      let fmax;
      _L$4: {
        const _bind$5 = _M0MPB3Map3getGssE(attrs, "forcerange");
        if (_bind$5 === undefined) {
          has_fr = false;
          fmin = 0;
          fmax = 0;
          break _L$4;
        } else {
          const _Some = _bind$5;
          const _s = _Some;
          let v;
          let _try_err;
          _L$5: {
            _L$6: {
              const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                v = _ok._0;
              } else {
                const _err = _bind$6;
                _try_err = _err._0;
                break _L$6;
              }
              break _L$5;
            }
            v = new _M0TPB5ArrayGdE([], 0);
          }
          if (v.len === 2) {
            if (0 >= v.len) {
              $panic();
            }
            const _tmp$2 = v.buf[0];
            if (1 >= v.len) {
              $panic();
            }
            has_fr = true;
            fmin = _tmp$2;
            fmax = v.buf[1];
            break _L$4;
          } else {
            has_fr = false;
            fmin = 0;
            fmax = 0;
            break _L$4;
          }
        }
      }
      let force_limited;
      _L$5: {
        _L$6: {
          const _bind$5 = _M0MPB3Map3getGssE(attrs, "forcelimited");
          if (_bind$5 === undefined) {
            break _L$6;
          } else {
            const _Some = _bind$5;
            const _x = _Some;
            switch (_x) {
              case "true": {
                force_limited = true;
                break;
              }
              case "false": {
                force_limited = false;
                break;
              }
              default: {
                break _L$6;
              }
            }
          }
          break _L$5;
        }
        force_limited = cfg.autolimits && (has_fr && fmin < fmax);
      }
      const _bind$5 = [];
      const extra_attrs = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
      let preserve_keys_buf = ["cranksite", "slidersite", "cranklength", "jointinparent", "kp", "kv", "dyntype", "gaintype", "biastype", "dynprm", "gainprm", "biasprm", "lengthrange", "force", "scale", "range", "timeconst"];
      let preserve_keys_len = 17;
      const _bind$6 = preserve_keys_len;
      const _bind$7 = preserve_keys_buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const pk = _bind$7[_$2];
          const _bind$8 = _M0MPB3Map3getGssE(attrs, pk);
          if (_bind$8 === undefined) {
          } else {
            const _Some = _bind$8;
            const _pv = _Some;
            _M0MPB3Map3setGssE(extra_attrs, pk, _pv);
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, new _M0TP315Steve_2dStrange8moonmjcf5model11ActuatorDef(out.len, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "name"), ""), node.tag, target_type, target_name, gear, ctrl_limited, cmin, cmax, force_limited, fmin, fmax, extra_attrs, node.span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler16compile__tendons(raw, defaults, cfg) {
  const out = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model9TendonDefE([], 0);
  const _bind = raw.tendons;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      const attrs = _M0MP315Steve_2dStrange8moonmjcf8compiler12DefaultTable7resolve(defaults, "main", "tendon", node);
      const terms = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model10TendonTermE([], 0);
      const _bind$4 = node.children;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const ch = _bind$6[_$2];
          if (ch.tag === "joint") {
            const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "coef");
            let coef;
            if (_bind$7 === undefined) {
              coef = 1;
            } else {
              const _Some = _bind$7;
              const _s = _Some;
              let _try_err;
              _L: {
                _L$2: {
                  const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_s);
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    coef = _ok._0;
                  } else {
                    const _err = _bind$8;
                    _try_err = _err._0;
                    break _L$2;
                  }
                  break _L;
                }
                coef = 1;
              }
            }
            _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(terms, new _M0TP315Steve_2dStrange8moonmjcf5model10TendonTerm("joint", _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "joint"), ""), coef, ""));
          } else {
            if (ch.tag === "site") {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(terms, new _M0TP315Steve_2dStrange8moonmjcf5model10TendonTerm("site", _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "site"), ""), 1, ""));
            } else {
              if (ch.tag === "geom") {
                _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(terms, new _M0TP315Steve_2dStrange8moonmjcf5model10TendonTerm("geom", _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "geom"), ""), 1, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(ch, "sidesite"), "")));
              }
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let has_r;
      let rmin;
      let rmax;
      _L: {
        const _bind$7 = _M0MPB3Map3getGssE(attrs, "range");
        if (_bind$7 === undefined) {
          has_r = false;
          rmin = 0;
          rmax = 0;
          break _L;
        } else {
          const _Some = _bind$7;
          const _s = _Some;
          let v;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                v = _ok._0;
              } else {
                const _err = _bind$8;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            v = new _M0TPB5ArrayGdE([], 0);
          }
          if (v.len === 2) {
            if (0 >= v.len) {
              $panic();
            }
            const _tmp$3 = v.buf[0];
            if (1 >= v.len) {
              $panic();
            }
            has_r = true;
            rmin = _tmp$3;
            rmax = v.buf[1];
            break _L;
          } else {
            has_r = false;
            rmin = 0;
            rmax = 0;
            break _L;
          }
        }
      }
      let limited;
      _L$2: {
        _L$3: {
          const _bind$7 = _M0MPB3Map3getGssE(attrs, "limited");
          if (_bind$7 === undefined) {
            break _L$3;
          } else {
            const _Some = _bind$7;
            const _x = _Some;
            switch (_x) {
              case "true": {
                limited = true;
                break;
              }
              case "false": {
                limited = false;
                break;
              }
              default: {
                break _L$3;
              }
            }
          }
          break _L$2;
        }
        limited = cfg.autolimits && (has_r && rmin < rmax);
      }
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, new _M0TP315Steve_2dStrange8moonmjcf5model9TendonDef(out.len, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(attrs, "name"), ""), node.tag, terms, limited, rmin, rmax, node.span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler16compile__sensors(raw) {
  const out = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model9SensorDefE([], 0);
  let target_keys_buf = ["joint", "site", "geom", "body", "tendon", "actuator", "objname"];
  let target_keys_len = 7;
  const _bind = raw.sensors;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      let t_attr = "";
      let t_name = "";
      const _bind$4 = target_keys_len;
      const _bind$5 = target_keys_buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const k = _bind$5[_$2];
          const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, k);
          if (_bind$6 === undefined) {
          } else {
            const _Some = _bind$6;
            const _v = _Some;
            t_attr = k;
            t_name = _v;
            break;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, new _M0TP315Steve_2dStrange8moonmjcf5model9SensorDef(out.len, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "name"), ""), node.tag, t_attr, t_name, node.span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler19compile__equalities(raw) {
  const out = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11EqualityDefE([], 0);
  const _bind = raw.equalities;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, new _M0TP315Steve_2dStrange8moonmjcf5model11EqualityDef(out.len, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "name"), ""), node.tag, node.attrs, node.span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler18compile__keyframes(raw) {
  const out = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model11KeyframeDefE([], 0);
  const _bind = raw.keyframes;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _L: {
        const _p = node.tag;
        const _p$2 = "key";
        if (!(_p === _p$2)) {
          break _L;
        }
        const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "time");
        let time;
        if (_bind$4 === undefined) {
          time = 0;
        } else {
          const _Some = _bind$4;
          const _s = _Some;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_s);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                time = _ok._0;
              } else {
                const _err = _bind$5;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            time = 0;
          }
        }
        const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "qpos");
        let qpos;
        if (_bind$5 === undefined) {
          qpos = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _Some = _bind$5;
          const _s = _Some;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                qpos = _ok._0;
              } else {
                const _err = _bind$6;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            qpos = new _M0TPB5ArrayGdE([], 0);
          }
        }
        const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "qvel");
        let qvel;
        if (_bind$6 === undefined) {
          qvel = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _Some = _bind$6;
          const _s = _Some;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                qvel = _ok._0;
              } else {
                const _err = _bind$7;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            qvel = new _M0TPB5ArrayGdE([], 0);
          }
        }
        const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "ctrl");
        let ctrl;
        if (_bind$7 === undefined) {
          ctrl = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _Some = _bind$7;
          const _s = _Some;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                ctrl = _ok._0;
              } else {
                const _err = _bind$8;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            ctrl = new _M0TPB5ArrayGdE([], 0);
          }
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(out, new _M0TP315Steve_2dStrange8moonmjcf5model11KeyframeDef(out.len, _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "name"), ""), time, qpos, qvel, ctrl, node.span));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__raw(raw) {
  const _bind = _M0FP315Steve_2dStrange8moonmjcf8compiler25compile__compiler__config(raw);
  let cfg;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    cfg = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8compiler23compile__option__config(raw);
  let option;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    option = _ok._0;
  } else {
    return _bind$2;
  }
  const defaults = _M0FP315Steve_2dStrange8moonmjcf8compiler21build__default__table(raw);
  const world_body = new _M0TP315Steve_2dStrange8moonmjcf5model7BodyDef(0, "world", 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, 0, 0, 0, 0, raw.span);
  const _tmp = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7BodyDefE([world_body], 1);
  const _tmp$2 = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model8JointDefE([], 0);
  const _tmp$3 = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7GeomDefE([], 0);
  const _tmp$4 = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7SiteDefE([], 0);
  const _tmp$5 = new _M0TPB5ArrayGdE([], 0);
  const _tmp$6 = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_M0FP315Steve_2dStrange8moonmjcf8compiler12compile__rawN7_2abindS4228, 0, 1), undefined);
  const _bind$3 = [];
  const _tmp$7 = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$3, 0, 0), undefined);
  const _bind$4 = [];
  const _tmp$8 = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$4, 0, 0), undefined);
  const _bind$5 = [];
  const state = new _M0TP315Steve_2dStrange8moonmjcf8compiler12CompileState(cfg, defaults, _tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, 0, 0, _tmp$6, _tmp$7, _tmp$8, _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$5, 0, 0), undefined));
  const _bind$6 = raw.worldbody;
  if (_bind$6 === undefined) {
  } else {
    const _Some = _bind$6;
    const _wb = _Some;
    const wb_geoms = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf5model7GeomDefE([], 0);
    const wb_inert = new _M0TPC13ref3RefGORP315Steve_2dStrange8moonmjcf3ast7RawNodeE(undefined);
    const top_bodies = new _M0TPB5ArrayGURP315Steve_2dStrange8moonmjcf3ast7RawNodesRP315Steve_2dStrange8moonmjcf6math3d9TransformEE([], 0);
    const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState23collect__body__contents(state, _wb.children, 0, 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235, "main", _M0MP315Steve_2dStrange8moonmjcf6math3d9Transform8identity(), wb_geoms, wb_inert, top_bodies);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = top_bodies.len;
    const _bind$9 = top_bodies.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$8) {
        const item = _bind$9[_];
        const _bnode = item._0;
        const _cls = item._1;
        const _tf = item._2;
        const _bind$10 = _M0MP315Steve_2dStrange8moonmjcf8compiler12CompileState13compile__body(state, _bnode, 0, _cls, _tf);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const actuators = _M0FP315Steve_2dStrange8moonmjcf8compiler18compile__actuators(raw, defaults, cfg);
  const tendons = _M0FP315Steve_2dStrange8moonmjcf8compiler16compile__tendons(raw, defaults, cfg);
  const sensors = _M0FP315Steve_2dStrange8moonmjcf8compiler16compile__sensors(raw);
  const equalities = _M0FP315Steve_2dStrange8moonmjcf8compiler19compile__equalities(raw);
  const keyframes = _M0FP315Steve_2dStrange8moonmjcf8compiler18compile__keyframes(raw);
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf5model7MjModel(raw.model_name, cfg, option, state.bodies, state.joints, state.geoms, state.sites, actuators, tendons, sensors, equalities, keyframes, state.nq, state.nv, state.qpos0, state.body_by_name, state.joint_by_name, state.geom_by_name, state.site_by_name));
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler20compile__xml_2einner(input, file, includes) {
  let raw;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3ast18parse__raw_2einner(input, file, includes);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        raw = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    switch (_try_err.$tag) {
      case 5: {
        const _InvalidRoot = _try_err;
        const _m = _InvalidRoot._0;
        const _sp = _InvalidRoot._1;
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure(_m, _sp));
      }
      case 4: {
        const _IncludeNotFound = _try_err;
        const _m$2 = _IncludeNotFound._0;
        const _sp$2 = _IncludeNotFound._1;
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure(_m$2, _sp$2));
      }
      case 3: {
        const _IncludeCycle = _try_err;
        const _m$3 = _IncludeCycle._0;
        const _sp$3 = _IncludeCycle._1;
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure(_m$3, _sp$3));
      }
      default: {
        const _XmlFailure = _try_err;
        const _m$4 = _XmlFailure._0;
        const _sp$4 = _XmlFailure._1;
        return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(new _M0DTPC15error5Error65Steve_2dStrange_2fmoonmjcf_2fcompiler_2eCompileError_2eAstFailure(_m$4, _sp$4));
      }
    }
  }
  return _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__raw(raw);
}
function _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__xml(input, file$46$opt, includes$46$opt) {
  let file;
  if (file$46$opt === undefined) {
    file = "<memory>";
  } else {
    const _Some = file$46$opt;
    file = _Some;
  }
  let includes;
  if (includes$46$opt === undefined) {
    const _bind = [];
    includes = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
  } else {
    const _Some = includes$46$opt;
    includes = _Some;
  }
  return _M0FP315Steve_2dStrange8moonmjcf8compiler20compile__xml_2einner(input, file, includes);
}
function _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(self, row, col) {
  const _bind = self.jacp;
  const _bind$2 = (Math.imul(row, self.nv) | 0) + col | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(self, row, col) {
  const _bind = self.jacr;
  const _bind$2 = (Math.imul(row, self.nv) | 0) + col | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, qpos) {
  if (qpos.len !== m.nq) {
    const _bind = `qpos length (${_M0MPC13int3Int18to__string_2einner(qpos.len, 10)}) does not match model.nq (${_M0MPC13int3Int18to__string_2einner(m.nq, 10)})`;
    const _bind$2 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "kinematics/kinematics.mbt:50:5-56:6@Steve-Strange/moonmjcf");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  const nb = m.bodies.len;
  const nj = m.joints.len;
  const ng = m.geoms.len;
  const ns = m.sites.len;
  const xpos = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const xquat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235);
  const xmat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38identity());
  const xipos = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const ximat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38identity());
  const xanchor = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nj, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const xaxis = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nj, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188);
  const jnt_world_quat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nj, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235);
  let _tmp = 1;
  while (true) {
    const b = _tmp;
    if (b < nb) {
      const _bind = m.bodies;
      if (b < 0 || b >= _bind.len) {
        $panic();
      }
      const body = _bind.buf[b];
      const p = body.parent_id;
      const j0 = body.jnt_start;
      const jn = body.jnt_num;
      let _tmp$2;
      if (jn === 1) {
        const _bind$2 = m.joints;
        if (j0 < 0 || j0 >= _bind$2.len) {
          $panic();
        }
        _tmp$2 = _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(_bind$2.buf[j0].joint_type, 0);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$2 = m.joints;
        if (j0 < 0 || j0 >= _bind$2.len) {
          $panic();
        }
        const qa = _bind$2.buf[j0].qpos_adr;
        if (qa < 0 || qa >= qpos.len) {
          $panic();
        }
        const _tmp$3 = qpos.buf[qa];
        const _bind$3 = qa + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= qpos.len) {
          $panic();
        }
        const _tmp$4 = qpos.buf[_bind$3];
        const _bind$4 = qa + 2 | 0;
        if (_bind$4 < 0 || _bind$4 >= qpos.len) {
          $panic();
        }
        const pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$3, _tmp$4, qpos.buf[_bind$4]);
        const _bind$5 = qa + 3 | 0;
        if (_bind$5 < 0 || _bind$5 >= qpos.len) {
          $panic();
        }
        const _tmp$5 = qpos.buf[_bind$5];
        const _bind$6 = qa + 4 | 0;
        if (_bind$6 < 0 || _bind$6 >= qpos.len) {
          $panic();
        }
        const _tmp$6 = qpos.buf[_bind$6];
        const _bind$7 = qa + 5 | 0;
        if (_bind$7 < 0 || _bind$7 >= qpos.len) {
          $panic();
        }
        const _tmp$7 = qpos.buf[_bind$7];
        const _bind$8 = qa + 6 | 0;
        if (_bind$8 < 0 || _bind$8 >= qpos.len) {
          $panic();
        }
        const quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(_tmp$5, _tmp$6, _tmp$7, qpos.buf[_bind$8]));
        if (b < 0 || b >= xpos.len) {
          $panic();
        }
        xpos.buf[b] = pos;
        if (b < 0 || b >= xquat.len) {
          $panic();
        }
        xquat.buf[b] = quat;
        if (j0 < 0 || j0 >= xanchor.len) {
          $panic();
        }
        xanchor.buf[j0] = pos;
        const _bind$9 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(quat, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188);
        if (j0 < 0 || j0 >= xaxis.len) {
          $panic();
        }
        xaxis.buf[j0] = _bind$9;
        if (j0 < 0 || j0 >= jnt_world_quat.len) {
          $panic();
        }
        jnt_world_quat.buf[j0] = quat;
      } else {
        if (p < 0 || p >= xpos.len) {
          $panic();
        }
        const _tmp$3 = xpos.buf[p];
        if (p < 0 || p >= xquat.len) {
          $panic();
        }
        let pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(xquat.buf[p], body.pos));
        if (p < 0 || p >= xquat.len) {
          $panic();
        }
        let quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(xquat.buf[p], body.quat));
        let _tmp$4 = j0;
        while (true) {
          const j = _tmp$4;
          if (j < (j0 + jn | 0)) {
            const _bind$2 = m.joints;
            if (j < 0 || j >= _bind$2.len) {
              $panic();
            }
            const jnt = _bind$2.buf[j];
            const qa = jnt.qpos_adr;
            const anchor = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(pos, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(quat, jnt.pos));
            const axis = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec39normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(quat, jnt.axis));
            if (j < 0 || j >= xanchor.len) {
              $panic();
            }
            xanchor.buf[j] = anchor;
            if (j < 0 || j >= xaxis.len) {
              $panic();
            }
            xaxis.buf[j] = axis;
            const _bind$3 = jnt.joint_type;
            switch (_bind$3) {
              case 2: {
                if (qa < 0 || qa >= qpos.len) {
                  $panic();
                }
                const dq = qpos.buf[qa] - jnt.ref_val;
                pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(pos, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(axis, dq));
                const _bind$4 = quat;
                if (j < 0 || j >= jnt_world_quat.len) {
                  $panic();
                }
                jnt_world_quat.buf[j] = _bind$4;
                break;
              }
              case 3: {
                if (qa < 0 || qa >= qpos.len) {
                  $panic();
                }
                const dq$2 = qpos.buf[qa] - jnt.ref_val;
                const q_loc = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(jnt.axis, dq$2);
                quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(quat, q_loc));
                pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(anchor, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(quat, jnt.pos));
                const _bind$5 = quat;
                if (j < 0 || j >= jnt_world_quat.len) {
                  $panic();
                }
                jnt_world_quat.buf[j] = _bind$5;
                break;
              }
              case 1: {
                if (qa < 0 || qa >= qpos.len) {
                  $panic();
                }
                const _tmp$5 = qpos.buf[qa];
                const _bind$6 = qa + 1 | 0;
                if (_bind$6 < 0 || _bind$6 >= qpos.len) {
                  $panic();
                }
                const _tmp$6 = qpos.buf[_bind$6];
                const _bind$7 = qa + 2 | 0;
                if (_bind$7 < 0 || _bind$7 >= qpos.len) {
                  $panic();
                }
                const _tmp$7 = qpos.buf[_bind$7];
                const _bind$8 = qa + 3 | 0;
                if (_bind$8 < 0 || _bind$8 >= qpos.len) {
                  $panic();
                }
                const qb = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(_tmp$5, _tmp$6, _tmp$7, qpos.buf[_bind$8]));
                quat = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(quat, qb));
                pos = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(anchor, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(quat, jnt.pos));
                const _bind$9 = quat;
                if (j < 0 || j >= jnt_world_quat.len) {
                  $panic();
                }
                jnt_world_quat.buf[j] = _bind$9;
                break;
              }
            }
            _tmp$4 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$2 = pos;
        if (b < 0 || b >= xpos.len) {
          $panic();
        }
        xpos.buf[b] = _bind$2;
        const _bind$3 = quat;
        if (b < 0 || b >= xquat.len) {
          $panic();
        }
        xquat.buf[b] = _bind$3;
      }
      if (b < 0 || b >= xquat.len) {
        $panic();
      }
      const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(xquat.buf[b]);
      if (b < 0 || b >= xmat.len) {
        $panic();
      }
      xmat.buf[b] = _bind$2;
      if (b < 0 || b >= xpos.len) {
        $panic();
      }
      const _tmp$3 = xpos.buf[b];
      if (b < 0 || b >= xquat.len) {
        $panic();
      }
      const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(xquat.buf[b], body.ipos));
      if (b < 0 || b >= xipos.len) {
        $panic();
      }
      xipos.buf[b] = _bind$3;
      if (b < 0 || b >= xmat.len) {
        $panic();
      }
      const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(xmat.buf[b], _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(body.iquat));
      if (b < 0 || b >= ximat.len) {
        $panic();
      }
      ximat.buf[b] = _bind$4;
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const geom_xpos = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(ng, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const geom_xmat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(ng, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38identity());
  let _tmp$2 = 0;
  while (true) {
    const g = _tmp$2;
    if (g < ng) {
      const _bind = m.geoms;
      if (g < 0 || g >= _bind.len) {
        $panic();
      }
      const gd = _bind.buf[g];
      const b = gd.body_id;
      if (b < 0 || b >= xpos.len) {
        $panic();
      }
      const _tmp$3 = xpos.buf[b];
      if (b < 0 || b >= xquat.len) {
        $panic();
      }
      const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(xquat.buf[b], gd.pos));
      if (g < 0 || g >= geom_xpos.len) {
        $panic();
      }
      geom_xpos.buf[g] = _bind$2;
      if (b < 0 || b >= xmat.len) {
        $panic();
      }
      const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(xmat.buf[b], _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(gd.quat));
      if (g < 0 || g >= geom_xmat.len) {
        $panic();
      }
      geom_xmat.buf[g] = _bind$3;
      _tmp$2 = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const site_xpos = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(ns, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const site_xmat = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(ns, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38identity());
  let _tmp$3 = 0;
  while (true) {
    const s = _tmp$3;
    if (s < ns) {
      const _bind = m.sites;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      const sd = _bind.buf[s];
      const b = sd.body_id;
      if (b < 0 || b >= xpos.len) {
        $panic();
      }
      const _tmp$4 = xpos.buf[b];
      if (b < 0 || b >= xquat.len) {
        $panic();
      }
      const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$4, _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat11rotate__vec(xquat.buf[b], sd.pos));
      if (s < 0 || s >= site_xpos.len) {
        $panic();
      }
      site_xpos.buf[s] = _bind$2;
      if (b < 0 || b >= xmat.len) {
        $panic();
      }
      const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat33mul(xmat.buf[b], _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(sd.quat));
      if (s < 0 || s >= site_xmat.len) {
        $panic();
      }
      site_xmat.buf[s] = _bind$3;
      _tmp$3 = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const subtree_mass = _M0MPC15array5Array4makeGdE(nb, 0);
  const subtree_weighted = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  let _tmp$4 = 0;
  while (true) {
    const b = _tmp$4;
    if (b < nb) {
      const _bind = m.bodies;
      if (b < 0 || b >= _bind.len) {
        $panic();
      }
      const bm = _bind.buf[b].mass;
      if (b < 0 || b >= subtree_mass.len) {
        $panic();
      }
      subtree_mass.buf[b] = bm;
      if (b < 0 || b >= xipos.len) {
        $panic();
      }
      const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(xipos.buf[b], bm);
      if (b < 0 || b >= subtree_weighted.len) {
        $panic();
      }
      subtree_weighted.buf[b] = _bind$2;
      _tmp$4 = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$5 = nb - 1 | 0;
  while (true) {
    const b = _tmp$5;
    if (b >= 1) {
      const _bind = m.bodies;
      if (b < 0 || b >= _bind.len) {
        $panic();
      }
      const p = _bind.buf[b].parent_id;
      if (p < 0 || p >= subtree_mass.len) {
        $panic();
      }
      const _tmp$6 = subtree_mass.buf[p];
      if (b < 0 || b >= subtree_mass.len) {
        $panic();
      }
      const _bind$2 = _tmp$6 + subtree_mass.buf[b];
      if (p < 0 || p >= subtree_mass.len) {
        $panic();
      }
      subtree_mass.buf[p] = _bind$2;
      if (p < 0 || p >= subtree_weighted.len) {
        $panic();
      }
      const _tmp$7 = subtree_weighted.buf[p];
      if (b < 0 || b >= subtree_weighted.len) {
        $panic();
      }
      const _bind$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$7, subtree_weighted.buf[b]);
      if (p < 0 || p >= subtree_weighted.len) {
        $panic();
      }
      subtree_weighted.buf[p] = _bind$3;
      _tmp$5 = b - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const subtree_com = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  let _tmp$6 = 0;
  while (true) {
    const b = _tmp$6;
    if (b < nb) {
      if (b < 0 || b >= subtree_mass.len) {
        $panic();
      }
      if (subtree_mass.buf[b] > 1e-15) {
        if (b < 0 || b >= subtree_weighted.len) {
          $panic();
        }
        const _tmp$7 = subtree_weighted.buf[b];
        if (b < 0 || b >= subtree_mass.len) {
          $panic();
        }
        const _bind = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(_tmp$7, 1 / subtree_mass.buf[b]);
        if (b < 0 || b >= subtree_com.len) {
          $panic();
        }
        subtree_com.buf[b] = _bind;
      } else {
        if (b < 0 || b >= xpos.len) {
          $panic();
        }
        const _bind = xpos.buf[b];
        if (b < 0 || b >= subtree_com.len) {
          $panic();
        }
        subtree_com.buf[b] = _bind;
      }
      _tmp$6 = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics6MjDataRPC15error5ErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf10kinematics6MjData(_M0MPC15array5Array4copyGdE(qpos), xpos, xquat, xmat, xipos, ximat, xanchor, xaxis, jnt_world_quat, geom_xpos, geom_xmat, site_xpos, site_xmat, subtree_mass, subtree_com));
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, col, lin, ang) {
  const _bind = (Math.imul(0, nv) | 0) + col | 0;
  const _bind$2 = lin.x;
  if (_bind < 0 || _bind >= jacp.len) {
    $panic();
  }
  jacp.buf[_bind] = _bind$2;
  const _bind$3 = (Math.imul(1, nv) | 0) + col | 0;
  const _bind$4 = lin.y;
  if (_bind$3 < 0 || _bind$3 >= jacp.len) {
    $panic();
  }
  jacp.buf[_bind$3] = _bind$4;
  const _bind$5 = (Math.imul(2, nv) | 0) + col | 0;
  const _bind$6 = lin.z;
  if (_bind$5 < 0 || _bind$5 >= jacp.len) {
    $panic();
  }
  jacp.buf[_bind$5] = _bind$6;
  const _bind$7 = (Math.imul(0, nv) | 0) + col | 0;
  const _bind$8 = ang.x;
  if (_bind$7 < 0 || _bind$7 >= jacr.len) {
    $panic();
  }
  jacr.buf[_bind$7] = _bind$8;
  const _bind$9 = (Math.imul(1, nv) | 0) + col | 0;
  const _bind$10 = ang.y;
  if (_bind$9 < 0 || _bind$9 >= jacr.len) {
    $panic();
  }
  jacr.buf[_bind$9] = _bind$10;
  const _bind$11 = (Math.imul(2, nv) | 0) + col | 0;
  const _bind$12 = ang.z;
  if (_bind$11 < 0 || _bind$11 >= jacr.len) {
    $panic();
  }
  jacr.buf[_bind$11] = _bind$12;
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__point(m, data, body_id, point) {
  if (body_id < 0 || body_id >= m.bodies.len) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__pointN6recordS4406, "kinematics/kinematics.mbt:222:5-222:33@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const nv = m.nv;
  const jacp = _M0MPC15array5Array4makeGdE(Math.imul(3, nv) | 0, 0);
  const jacr = _M0MPC15array5Array4makeGdE(Math.imul(3, nv) | 0, 0);
  let cur = body_id;
  while (true) {
    if (cur > 0) {
      const _bind = m.bodies;
      const _bind$2 = cur;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const body = _bind.buf[_bind$2];
      let _tmp = body.jnt_start;
      while (true) {
        const j = _tmp;
        if (j < (body.jnt_start + body.jnt_num | 0)) {
          const _bind$3 = m.joints;
          if (j < 0 || j >= _bind$3.len) {
            $panic();
          }
          const jnt = _bind$3.buf[j];
          const d = jnt.dof_adr;
          const _bind$4 = data.xanchor;
          if (j < 0 || j >= _bind$4.len) {
            $panic();
          }
          const anchor = _bind$4.buf[j];
          const offset = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(point, anchor);
          const _bind$5 = jnt.joint_type;
          switch (_bind$5) {
            case 2: {
              const _bind$6 = data.xaxis;
              if (j < 0 || j >= _bind$6.len) {
                $panic();
              }
              const ax = _bind$6.buf[j];
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d, ax, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
              break;
            }
            case 3: {
              const _bind$7 = data.xaxis;
              if (j < 0 || j >= _bind$7.len) {
                $panic();
              }
              const ax$2 = _bind$7.buf[j];
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ax$2, offset), ax$2);
              break;
            }
            case 1: {
              const _bind$8 = data.jnt_world_quat;
              if (j < 0 || j >= _bind$8.len) {
                $panic();
              }
              const rot = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(_bind$8.buf[j]);
              const ex = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot.m00, rot.m10, rot.m20);
              const ey = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot.m01, rot.m11, rot.m21);
              const ez = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot.m02, rot.m12, rot.m22);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ex, offset), ex);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 1 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ey, offset), ey);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 2 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ez, offset), ez);
              break;
            }
            default: {
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__xN6recordS3186, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 1 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__yN6recordS3187, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 2 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec37unit__zN6recordS3188, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
              const _bind$9 = data.xmat;
              const _bind$10 = cur;
              if (_bind$10 < 0 || _bind$10 >= _bind$9.len) {
                $panic();
              }
              const rot$2 = _bind$9.buf[_bind$10];
              const ex$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot$2.m00, rot$2.m10, rot$2.m20);
              const ey$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot$2.m01, rot$2.m11, rot$2.m21);
              const ez$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(rot$2.m02, rot$2.m12, rot$2.m22);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 3 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ex$2, offset), ex$2);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 4 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ey$2, offset), ey$2);
              _M0FP315Steve_2dStrange8moonmjcf10kinematics13set__jac__col(jacp, jacr, nv, d + 5 | 0, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(ez$2, offset), ez$2);
            }
          }
          _tmp = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      cur = body.parent_id;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf10kinematics8JacobianRPC15error5ErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf10kinematics8Jacobian(nv, jacp, jacr));
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__body(m, data, body_id) {
  const _bind = data.xpos;
  if (body_id < 0 || body_id >= _bind.len) {
    $panic();
  }
  return _M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__point(m, data, body_id, _bind.buf[body_id]);
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics14jac__body__com(m, data, body_id) {
  const _bind = data.xipos;
  if (body_id < 0 || body_id >= _bind.len) {
    $panic();
  }
  return _M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__point(m, data, body_id, _bind.buf[body_id]);
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__site(m, data, site_id) {
  if (site_id < 0 || site_id >= m.sites.len) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__siteN6recordS4451, "kinematics/kinematics.mbt:324:5-324:33@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = m.sites;
  if (site_id < 0 || site_id >= _bind.len) {
    $panic();
  }
  const s = _bind.buf[site_id];
  const _tmp = s.body_id;
  const _bind$2 = data.site_xpos;
  if (site_id < 0 || site_id >= _bind$2.len) {
    $panic();
  }
  return _M0FP315Steve_2dStrange8moonmjcf10kinematics10jac__point(m, data, _tmp, _bind$2.buf[site_id]);
}
function _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__pos(m, qpos, qvel, dt) {
  if (qpos.len !== m.nq || qvel.len !== m.nv) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__posN6recordS4458, "kinematics/kinematics.mbt:340:5-340:48@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const out = _M0MPC15array5Array4copyGdE(qpos);
  const _bind = m.joints;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const j = _bind$3[_];
      const qa = j.qpos_adr;
      const da = j.dof_adr;
      _L: {
        _L$2: {
          const _bind$4 = j.joint_type;
          switch (_bind$4) {
            case 2: {
              break _L$2;
            }
            case 3: {
              break _L$2;
            }
            case 1: {
              if (qa < 0 || qa >= qpos.len) {
                $panic();
              }
              const _tmp$2 = qpos.buf[qa];
              const _bind$5 = qa + 1 | 0;
              if (_bind$5 < 0 || _bind$5 >= qpos.len) {
                $panic();
              }
              const _tmp$3 = qpos.buf[_bind$5];
              const _bind$6 = qa + 2 | 0;
              if (_bind$6 < 0 || _bind$6 >= qpos.len) {
                $panic();
              }
              const _tmp$4 = qpos.buf[_bind$6];
              const _bind$7 = qa + 3 | 0;
              if (_bind$7 < 0 || _bind$7 >= qpos.len) {
                $panic();
              }
              const q = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(_tmp$2, _tmp$3, _tmp$4, qpos.buf[_bind$7]);
              if (da < 0 || da >= qvel.len) {
                $panic();
              }
              const _tmp$5 = qvel.buf[da];
              const _bind$8 = da + 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= qvel.len) {
                $panic();
              }
              const _tmp$6 = qvel.buf[_bind$8];
              const _bind$9 = da + 2 | 0;
              if (_bind$9 < 0 || _bind$9 >= qvel.len) {
                $panic();
              }
              const w = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$5, _tmp$6, qvel.buf[_bind$9]), dt);
              const wn = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(w);
              const dq = wn < 1e-15 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235 : _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(w, 1 / wn), wn);
              const q2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(q, dq));
              const _bind$10 = q2.w;
              if (qa < 0 || qa >= out.len) {
                $panic();
              }
              out.buf[qa] = _bind$10;
              const _bind$11 = qa + 1 | 0;
              const _bind$12 = q2.x;
              if (_bind$11 < 0 || _bind$11 >= out.len) {
                $panic();
              }
              out.buf[_bind$11] = _bind$12;
              const _bind$13 = qa + 2 | 0;
              const _bind$14 = q2.y;
              if (_bind$13 < 0 || _bind$13 >= out.len) {
                $panic();
              }
              out.buf[_bind$13] = _bind$14;
              const _bind$15 = qa + 3 | 0;
              const _bind$16 = q2.z;
              if (_bind$15 < 0 || _bind$15 >= out.len) {
                $panic();
              }
              out.buf[_bind$15] = _bind$16;
              break;
            }
            default: {
              if (qa < 0 || qa >= qpos.len) {
                $panic();
              }
              const _tmp$7 = qpos.buf[qa];
              if (da < 0 || da >= qvel.len) {
                $panic();
              }
              const _bind$17 = _tmp$7 + qvel.buf[da] * dt;
              if (qa < 0 || qa >= out.len) {
                $panic();
              }
              out.buf[qa] = _bind$17;
              const _bind$18 = qa + 1 | 0;
              const _bind$19 = qa + 1 | 0;
              if (_bind$19 < 0 || _bind$19 >= qpos.len) {
                $panic();
              }
              const _tmp$8 = qpos.buf[_bind$19];
              const _bind$20 = da + 1 | 0;
              if (_bind$20 < 0 || _bind$20 >= qvel.len) {
                $panic();
              }
              const _bind$21 = _tmp$8 + qvel.buf[_bind$20] * dt;
              if (_bind$18 < 0 || _bind$18 >= out.len) {
                $panic();
              }
              out.buf[_bind$18] = _bind$21;
              const _bind$22 = qa + 2 | 0;
              const _bind$23 = qa + 2 | 0;
              if (_bind$23 < 0 || _bind$23 >= qpos.len) {
                $panic();
              }
              const _tmp$9 = qpos.buf[_bind$23];
              const _bind$24 = da + 2 | 0;
              if (_bind$24 < 0 || _bind$24 >= qvel.len) {
                $panic();
              }
              const _bind$25 = _tmp$9 + qvel.buf[_bind$24] * dt;
              if (_bind$22 < 0 || _bind$22 >= out.len) {
                $panic();
              }
              out.buf[_bind$22] = _bind$25;
              const _bind$26 = qa + 3 | 0;
              if (_bind$26 < 0 || _bind$26 >= qpos.len) {
                $panic();
              }
              const _tmp$10 = qpos.buf[_bind$26];
              const _bind$27 = qa + 4 | 0;
              if (_bind$27 < 0 || _bind$27 >= qpos.len) {
                $panic();
              }
              const _tmp$11 = qpos.buf[_bind$27];
              const _bind$28 = qa + 5 | 0;
              if (_bind$28 < 0 || _bind$28 >= qpos.len) {
                $panic();
              }
              const _tmp$12 = qpos.buf[_bind$28];
              const _bind$29 = qa + 6 | 0;
              if (_bind$29 < 0 || _bind$29 >= qpos.len) {
                $panic();
              }
              const q$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3new(_tmp$10, _tmp$11, _tmp$12, qpos.buf[_bind$29]);
              const _bind$30 = da + 3 | 0;
              if (_bind$30 < 0 || _bind$30 >= qvel.len) {
                $panic();
              }
              const _tmp$13 = qvel.buf[_bind$30];
              const _bind$31 = da + 4 | 0;
              if (_bind$31 < 0 || _bind$31 >= qvel.len) {
                $panic();
              }
              const _tmp$14 = qvel.buf[_bind$31];
              const _bind$32 = da + 5 | 0;
              if (_bind$32 < 0 || _bind$32 >= qvel.len) {
                $panic();
              }
              const w$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$13, _tmp$14, qvel.buf[_bind$32]), dt);
              const wn$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34norm(w$2);
              const dq$2 = wn$2 < 1e-15 ? _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8identityN6recordS3235 : _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat17from__axis__angle(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(w$2, 1 / wn$2), wn$2);
              const q2$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9normalize(_M0MP315Steve_2dStrange8moonmjcf6math3d4Quat3mul(q$2, dq$2));
              const _bind$33 = qa + 3 | 0;
              const _bind$34 = q2$2.w;
              if (_bind$33 < 0 || _bind$33 >= out.len) {
                $panic();
              }
              out.buf[_bind$33] = _bind$34;
              const _bind$35 = qa + 4 | 0;
              const _bind$36 = q2$2.x;
              if (_bind$35 < 0 || _bind$35 >= out.len) {
                $panic();
              }
              out.buf[_bind$35] = _bind$36;
              const _bind$37 = qa + 5 | 0;
              const _bind$38 = q2$2.y;
              if (_bind$37 < 0 || _bind$37 >= out.len) {
                $panic();
              }
              out.buf[_bind$37] = _bind$38;
              const _bind$39 = qa + 6 | 0;
              const _bind$40 = q2$2.z;
              if (_bind$39 < 0 || _bind$39 >= out.len) {
                $panic();
              }
              out.buf[_bind$39] = _bind$40;
            }
          }
          break _L;
        }
        if (qa < 0 || qa >= qpos.len) {
          $panic();
        }
        const _tmp$2 = qpos.buf[qa];
        if (da < 0 || da >= qvel.len) {
          $panic();
        }
        const _bind$4 = _tmp$2 + qvel.buf[da] * dt;
        if (qa < 0 || qa >= out.len) {
          $panic();
        }
        out.buf[qa] = _bind$4;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
}
function _M0MP315Steve_2dStrange8moonmjcf8dynamics10MassMatrix3get(self, row, col) {
  const _bind = self.data;
  const _bind$2 = (Math.imul(row, self.nv) | 0) + col | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics12mass__matrix(m, data) {
  const nv = m.nv;
  const mat = _M0MPC15array5Array4makeGdE(Math.imul(nv, nv) | 0, 0);
  let _tmp = 1;
  while (true) {
    const b = _tmp;
    if (b < m.bodies.len) {
      _L: {
        const _bind = m.bodies;
        if (b < 0 || b >= _bind.len) {
          $panic();
        }
        const body = _bind.buf[b];
        if (body.mass <= 0 && (body.inertia.x <= 0 && (body.inertia.y <= 0 && body.inertia.z <= 0))) {
          break _L;
        }
        const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf10kinematics14jac__body__com(m, data, b);
        let jac;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          jac = _ok._0;
        } else {
          return _bind$2;
        }
        const _tmp$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34diag(body.inertia);
        const _bind$3 = data.ximat;
        if (b < 0 || b >= _bind$3.len) {
          $panic();
        }
        const iw = _M0FP315Steve_2dStrange8moonmjcf6math3d20rotate__inertia__mat(_tmp$2, _bind$3.buf[b]);
        let _tmp$3 = 0;
        while (true) {
          const i = _tmp$3;
          if (i < nv) {
            _L$2: {
              const jpi = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 0, i), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 1, i), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 2, i));
              const jri = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 0, i), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 1, i), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 2, i));
              if (_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(jpi) === 0 && _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec38norm__sq(jri) === 0) {
                break _L$2;
              }
              const iw_jri = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(iw, jri);
              let _tmp$4 = i;
              while (true) {
                const j = _tmp$4;
                if (j < nv) {
                  const jpj = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 0, j), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 1, j), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__p(jac, 2, j));
                  const jrj = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 0, j), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 1, j), _M0MP315Steve_2dStrange8moonmjcf10kinematics8Jacobian6get__r(jac, 2, j));
                  const contrib = body.mass * (jpi.x * jpj.x + jpi.y * jpj.y + jpi.z * jpj.z) + (jrj.x * iw_jri.x + jrj.y * iw_jri.y + jrj.z * iw_jri.z);
                  if (contrib !== 0) {
                    const _bind$4 = (Math.imul(i, nv) | 0) + j | 0;
                    const _bind$5 = (Math.imul(i, nv) | 0) + j | 0;
                    if (_bind$5 < 0 || _bind$5 >= mat.len) {
                      $panic();
                    }
                    const _bind$6 = mat.buf[_bind$5] + contrib;
                    if (_bind$4 < 0 || _bind$4 >= mat.len) {
                      $panic();
                    }
                    mat.buf[_bind$4] = _bind$6;
                    if (i !== j) {
                      const _bind$7 = (Math.imul(j, nv) | 0) + i | 0;
                      const _bind$8 = (Math.imul(j, nv) | 0) + i | 0;
                      if (_bind$8 < 0 || _bind$8 >= mat.len) {
                        $panic();
                      }
                      const _bind$9 = mat.buf[_bind$8] + contrib;
                      if (_bind$7 < 0 || _bind$7 >= mat.len) {
                        $panic();
                      }
                      mat.buf[_bind$7] = _bind$9;
                    }
                  }
                  _tmp$4 = j + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              break _L$2;
            }
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = m.joints;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const j = _bind$3[_];
      if (j.armature !== 0) {
        const d0 = j.dof_adr;
        const dn = _M0MP315Steve_2dStrange8moonmjcf5model9JointType2nv(j.joint_type);
        let _tmp$3 = 0;
        while (true) {
          const k = _tmp$3;
          if (k < dn) {
            const idx = (Math.imul(d0 + k | 0, nv) | 0) + (d0 + k | 0) | 0;
            if (idx < 0 || idx >= mat.len) {
              $panic();
            }
            const _bind$4 = mat.buf[idx] + j.armature;
            if (idx < 0 || idx >= mat.len) {
              $panic();
            }
            mat.buf[idx] = _bind$4;
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315Steve_2dStrange8moonmjcf8dynamics10MassMatrixRPC15error5ErrorE2Ok(new _M0TP315Steve_2dStrange8moonmjcf8dynamics10MassMatrix(nv, mat));
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics23rnea__inverse__dynamics(m, data, qvel, qacc) {
  const nv = m.nv;
  if (qvel.len !== nv || qacc.len !== nv) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf8dynamics23rnea__inverse__dynamicsN6recordS4567, "dynamics/dynamics.mbt:85:5-85:52@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const nb = m.bodies.len;
  const omega = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const vel = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const alpha = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const acc = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const _bind = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33neg(m.option.gravity);
  if (0 >= acc.len) {
    $panic();
  }
  acc.buf[0] = _bind;
  let _tmp = 1;
  while (true) {
    const b = _tmp;
    if (b < nb) {
      const _bind$2 = m.bodies;
      if (b < 0 || b >= _bind$2.len) {
        $panic();
      }
      const body = _bind$2.buf[b];
      const p = body.parent_id;
      const _bind$3 = data.xipos;
      if (b < 0 || b >= _bind$3.len) {
        $panic();
      }
      const _tmp$2 = _bind$3.buf[b];
      const _bind$4 = data.xipos;
      if (p < 0 || p >= _bind$4.len) {
        $panic();
      }
      const r_pb = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_tmp$2, _bind$4.buf[p]);
      if (p < 0 || p >= omega.len) {
        $panic();
      }
      let w = omega.buf[p];
      if (p < 0 || p >= vel.len) {
        $panic();
      }
      const _tmp$3 = vel.buf[p];
      if (p < 0 || p >= omega.len) {
        $panic();
      }
      let v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(omega.buf[p], r_pb));
      if (p < 0 || p >= alpha.len) {
        $panic();
      }
      let a_ang = alpha.buf[p];
      if (p < 0 || p >= acc.len) {
        $panic();
      }
      const _tmp$4 = acc.buf[p];
      if (p < 0 || p >= alpha.len) {
        $panic();
      }
      const _tmp$5 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$4, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(alpha.buf[p], r_pb));
      if (p < 0 || p >= omega.len) {
        $panic();
      }
      const _tmp$6 = omega.buf[p];
      if (p < 0 || p >= omega.len) {
        $panic();
      }
      let a_lin = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$5, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(_tmp$6, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(omega.buf[p], r_pb)));
      let _tmp$7 = body.jnt_start;
      while (true) {
        const j = _tmp$7;
        if (j < (body.jnt_start + body.jnt_num | 0)) {
          const _bind$5 = m.joints;
          if (j < 0 || j >= _bind$5.len) {
            $panic();
          }
          const jnt = _bind$5.buf[j];
          const d = jnt.dof_adr;
          const _bind$6 = data.xanchor;
          if (j < 0 || j >= _bind$6.len) {
            $panic();
          }
          const anchor = _bind$6.buf[j];
          const _bind$7 = data.xipos;
          if (b < 0 || b >= _bind$7.len) {
            $panic();
          }
          const r_jb = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_bind$7.buf[b], anchor);
          const _bind$8 = jnt.joint_type;
          switch (_bind$8) {
            case 2: {
              const _bind$9 = data.xaxis;
              if (j < 0 || j >= _bind$9.len) {
                $panic();
              }
              const u = _bind$9.buf[j];
              if (d < 0 || d >= qvel.len) {
                $panic();
              }
              const dq = qvel.buf[d];
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const ddq = qacc.buf[d];
              const w_x_u = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, u);
              v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(v, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(u, dq));
              a_lin = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_lin, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(u, ddq)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(w_x_u, 2 * dq));
              break;
            }
            case 3: {
              const _bind$10 = data.xaxis;
              if (j < 0 || j >= _bind$10.len) {
                $panic();
              }
              const u$2 = _bind$10.buf[j];
              if (d < 0 || d >= qvel.len) {
                $panic();
              }
              const dq$2 = qvel.buf[d];
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const ddq$2 = qacc.buf[d];
              const v_o = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(v, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb));
              const a_o = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(a_lin, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(a_ang, r_jb)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb)));
              const w_rel = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(u$2, dq$2);
              const w_new = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(w, w_rel);
              const a_ang_new = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_ang, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(u$2, ddq$2)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, w_rel));
              w = w_new;
              a_ang = a_ang_new;
              v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(v_o, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb));
              a_lin = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_o, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(a_ang, r_jb)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb)));
              break;
            }
            case 1: {
              const _bind$11 = data.jnt_world_quat;
              if (j < 0 || j >= _bind$11.len) {
                $panic();
              }
              const rot = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(_bind$11.buf[j]);
              const v_o$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(v, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb));
              const a_o$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(a_lin, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(a_ang, r_jb)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb)));
              if (d < 0 || d >= qvel.len) {
                $panic();
              }
              const _tmp$8 = qvel.buf[d];
              const _bind$12 = d + 1 | 0;
              if (_bind$12 < 0 || _bind$12 >= qvel.len) {
                $panic();
              }
              const _tmp$9 = qvel.buf[_bind$12];
              const _bind$13 = d + 2 | 0;
              if (_bind$13 < 0 || _bind$13 >= qvel.len) {
                $panic();
              }
              const w_loc = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(rot, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$8, _tmp$9, qvel.buf[_bind$13]));
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _tmp$10 = qacc.buf[d];
              const _bind$14 = d + 1 | 0;
              if (_bind$14 < 0 || _bind$14 >= qacc.len) {
                $panic();
              }
              const _tmp$11 = qacc.buf[_bind$14];
              const _bind$15 = d + 2 | 0;
              if (_bind$15 < 0 || _bind$15 >= qacc.len) {
                $panic();
              }
              const a_loc = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(rot, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$10, _tmp$11, qacc.buf[_bind$15]));
              const w_new$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(w, w_loc);
              const a_ang_new$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_ang, a_loc), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, w_loc));
              w = w_new$2;
              a_ang = a_ang_new$2;
              v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(v_o$2, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb));
              a_lin = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_o$2, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(a_ang, r_jb)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb)));
              break;
            }
            default: {
              const _bind$16 = data.xmat;
              if (b < 0 || b >= _bind$16.len) {
                $panic();
              }
              const rot$2 = _bind$16.buf[b];
              if (d < 0 || d >= qvel.len) {
                $panic();
              }
              const _tmp$12 = qvel.buf[d];
              const _bind$17 = d + 1 | 0;
              if (_bind$17 < 0 || _bind$17 >= qvel.len) {
                $panic();
              }
              const _tmp$13 = qvel.buf[_bind$17];
              const _bind$18 = d + 2 | 0;
              if (_bind$18 < 0 || _bind$18 >= qvel.len) {
                $panic();
              }
              const v_o$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$12, _tmp$13, qvel.buf[_bind$18]);
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _tmp$14 = qacc.buf[d];
              const _bind$19 = d + 1 | 0;
              if (_bind$19 < 0 || _bind$19 >= qacc.len) {
                $panic();
              }
              const _tmp$15 = qacc.buf[_bind$19];
              const _bind$20 = d + 2 | 0;
              if (_bind$20 < 0 || _bind$20 >= qacc.len) {
                $panic();
              }
              const a_o$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$14, _tmp$15, qacc.buf[_bind$20]), m.option.gravity);
              const _bind$21 = d + 3 | 0;
              if (_bind$21 < 0 || _bind$21 >= qvel.len) {
                $panic();
              }
              const _tmp$16 = qvel.buf[_bind$21];
              const _bind$22 = d + 4 | 0;
              if (_bind$22 < 0 || _bind$22 >= qvel.len) {
                $panic();
              }
              const _tmp$17 = qvel.buf[_bind$22];
              const _bind$23 = d + 5 | 0;
              if (_bind$23 < 0 || _bind$23 >= qvel.len) {
                $panic();
              }
              w = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(rot$2, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$16, _tmp$17, qvel.buf[_bind$23]));
              const _bind$24 = d + 3 | 0;
              if (_bind$24 < 0 || _bind$24 >= qacc.len) {
                $panic();
              }
              const _tmp$18 = qacc.buf[_bind$24];
              const _bind$25 = d + 4 | 0;
              if (_bind$25 < 0 || _bind$25 >= qacc.len) {
                $panic();
              }
              const _tmp$19 = qacc.buf[_bind$25];
              const _bind$26 = d + 5 | 0;
              if (_bind$26 < 0 || _bind$26 >= qacc.len) {
                $panic();
              }
              a_ang = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(rot$2, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33new(_tmp$18, _tmp$19, qacc.buf[_bind$26]));
              v = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(v_o$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb));
              a_lin = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(a_o$3, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(a_ang, r_jb)), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(w, r_jb)));
            }
          }
          _tmp$7 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = w;
      if (b < 0 || b >= omega.len) {
        $panic();
      }
      omega.buf[b] = _bind$5;
      const _bind$6 = v;
      if (b < 0 || b >= vel.len) {
        $panic();
      }
      vel.buf[b] = _bind$6;
      const _bind$7 = a_ang;
      if (b < 0 || b >= alpha.len) {
        $panic();
      }
      alpha.buf[b] = _bind$7;
      const _bind$8 = a_lin;
      if (b < 0 || b >= acc.len) {
        $panic();
      }
      acc.buf[b] = _bind$8;
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const force = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  const torque = _M0MPC15array5Array4makeGRP315Steve_2dStrange8moonmjcf6math3d4QuatE(nb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec34zeroN6recordS3185);
  let _tmp$2 = 1;
  while (true) {
    const b = _tmp$2;
    if (b < nb) {
      const _bind$2 = m.bodies;
      if (b < 0 || b >= _bind$2.len) {
        $panic();
      }
      const body = _bind$2.buf[b];
      const _tmp$3 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat34diag(body.inertia);
      const _bind$3 = data.ximat;
      if (b < 0 || b >= _bind$3.len) {
        $panic();
      }
      const iw = _M0FP315Steve_2dStrange8moonmjcf6math3d20rotate__inertia__mat(_tmp$3, _bind$3.buf[b]);
      if (b < 0 || b >= acc.len) {
        $panic();
      }
      const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35scale(acc.buf[b], body.mass);
      if (b < 0 || b >= force.len) {
        $panic();
      }
      force.buf[b] = _bind$4;
      if (b < 0 || b >= alpha.len) {
        $panic();
      }
      const _tmp$4 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(iw, alpha.buf[b]);
      if (b < 0 || b >= omega.len) {
        $panic();
      }
      const _tmp$5 = omega.buf[b];
      if (b < 0 || b >= omega.len) {
        $panic();
      }
      const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_tmp$4, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(_tmp$5, _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(iw, omega.buf[b])));
      if (b < 0 || b >= torque.len) {
        $panic();
      }
      torque.buf[b] = _bind$5;
      _tmp$2 = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const qfrc = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp$3 = nb - 1 | 0;
  while (true) {
    const b = _tmp$3;
    if (b >= 1) {
      const _bind$2 = m.bodies;
      if (b < 0 || b >= _bind$2.len) {
        $panic();
      }
      const body = _bind$2.buf[b];
      if (b < 0 || b >= force.len) {
        $panic();
      }
      const fb = force.buf[b];
      if (b < 0 || b >= torque.len) {
        $panic();
      }
      const tb = torque.buf[b];
      let _tmp$4 = body.jnt_start;
      while (true) {
        const j = _tmp$4;
        if (j < (body.jnt_start + body.jnt_num | 0)) {
          const _bind$3 = m.joints;
          if (j < 0 || j >= _bind$3.len) {
            $panic();
          }
          const jnt = _bind$3.buf[j];
          const d = jnt.dof_adr;
          const _bind$4 = data.xipos;
          if (b < 0 || b >= _bind$4.len) {
            $panic();
          }
          const _tmp$5 = _bind$4.buf[b];
          const _bind$5 = data.xanchor;
          if (j < 0 || j >= _bind$5.len) {
            $panic();
          }
          const r_jb = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_tmp$5, _bind$5.buf[j]);
          const t_anchor = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(tb, _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(r_jb, fb));
          const _bind$6 = jnt.joint_type;
          switch (_bind$6) {
            case 2: {
              const _bind$7 = data.xaxis;
              if (j < 0 || j >= _bind$7.len) {
                $panic();
              }
              const _p = _bind$7.buf[j];
              const _tmp$6 = _p.x * fb.x + _p.y * fb.y + _p.z * fb.z;
              const _tmp$7 = jnt.armature;
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _bind$8 = _tmp$6 + _tmp$7 * qacc.buf[d];
              if (d < 0 || d >= qfrc.len) {
                $panic();
              }
              qfrc.buf[d] = _bind$8;
              break;
            }
            case 3: {
              const _bind$9 = data.xaxis;
              if (j < 0 || j >= _bind$9.len) {
                $panic();
              }
              const _p$2 = _bind$9.buf[j];
              const _tmp$8 = _p$2.x * t_anchor.x + _p$2.y * t_anchor.y + _p$2.z * t_anchor.z;
              const _tmp$9 = jnt.armature;
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _bind$10 = _tmp$8 + _tmp$9 * qacc.buf[d];
              if (d < 0 || d >= qfrc.len) {
                $panic();
              }
              qfrc.buf[d] = _bind$10;
              break;
            }
            case 1: {
              const _bind$11 = data.jnt_world_quat;
              if (j < 0 || j >= _bind$11.len) {
                $panic();
              }
              const rot = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat8to__mat3(_bind$11.buf[j]);
              const loc = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat39transpose(rot), t_anchor);
              const _tmp$10 = loc.x;
              const _tmp$11 = jnt.armature;
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _bind$12 = _tmp$10 + _tmp$11 * qacc.buf[d];
              if (d < 0 || d >= qfrc.len) {
                $panic();
              }
              qfrc.buf[d] = _bind$12;
              const _bind$13 = d + 1 | 0;
              const _tmp$12 = loc.y;
              const _tmp$13 = jnt.armature;
              const _bind$14 = d + 1 | 0;
              if (_bind$14 < 0 || _bind$14 >= qacc.len) {
                $panic();
              }
              const _bind$15 = _tmp$12 + _tmp$13 * qacc.buf[_bind$14];
              if (_bind$13 < 0 || _bind$13 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$13] = _bind$15;
              const _bind$16 = d + 2 | 0;
              const _tmp$14 = loc.z;
              const _tmp$15 = jnt.armature;
              const _bind$17 = d + 2 | 0;
              if (_bind$17 < 0 || _bind$17 >= qacc.len) {
                $panic();
              }
              const _bind$18 = _tmp$14 + _tmp$15 * qacc.buf[_bind$17];
              if (_bind$16 < 0 || _bind$16 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$16] = _bind$18;
              break;
            }
            default: {
              const _tmp$16 = fb.x;
              const _tmp$17 = jnt.armature;
              if (d < 0 || d >= qacc.len) {
                $panic();
              }
              const _bind$19 = _tmp$16 + _tmp$17 * qacc.buf[d];
              if (d < 0 || d >= qfrc.len) {
                $panic();
              }
              qfrc.buf[d] = _bind$19;
              const _bind$20 = d + 1 | 0;
              const _tmp$18 = fb.y;
              const _tmp$19 = jnt.armature;
              const _bind$21 = d + 1 | 0;
              if (_bind$21 < 0 || _bind$21 >= qacc.len) {
                $panic();
              }
              const _bind$22 = _tmp$18 + _tmp$19 * qacc.buf[_bind$21];
              if (_bind$20 < 0 || _bind$20 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$20] = _bind$22;
              const _bind$23 = d + 2 | 0;
              const _tmp$20 = fb.z;
              const _tmp$21 = jnt.armature;
              const _bind$24 = d + 2 | 0;
              if (_bind$24 < 0 || _bind$24 >= qacc.len) {
                $panic();
              }
              const _bind$25 = _tmp$20 + _tmp$21 * qacc.buf[_bind$24];
              if (_bind$23 < 0 || _bind$23 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$23] = _bind$25;
              const _bind$26 = data.xmat;
              if (b < 0 || b >= _bind$26.len) {
                $panic();
              }
              const loc$2 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Mat38mul__vec(_M0MP315Steve_2dStrange8moonmjcf6math3d4Mat39transpose(_bind$26.buf[b]), t_anchor);
              const _bind$27 = d + 3 | 0;
              const _tmp$22 = loc$2.x;
              const _tmp$23 = jnt.armature;
              const _bind$28 = d + 3 | 0;
              if (_bind$28 < 0 || _bind$28 >= qacc.len) {
                $panic();
              }
              const _bind$29 = _tmp$22 + _tmp$23 * qacc.buf[_bind$28];
              if (_bind$27 < 0 || _bind$27 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$27] = _bind$29;
              const _bind$30 = d + 4 | 0;
              const _tmp$24 = loc$2.y;
              const _tmp$25 = jnt.armature;
              const _bind$31 = d + 4 | 0;
              if (_bind$31 < 0 || _bind$31 >= qacc.len) {
                $panic();
              }
              const _bind$32 = _tmp$24 + _tmp$25 * qacc.buf[_bind$31];
              if (_bind$30 < 0 || _bind$30 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$30] = _bind$32;
              const _bind$33 = d + 5 | 0;
              const _tmp$26 = loc$2.z;
              const _tmp$27 = jnt.armature;
              const _bind$34 = d + 5 | 0;
              if (_bind$34 < 0 || _bind$34 >= qacc.len) {
                $panic();
              }
              const _bind$35 = _tmp$26 + _tmp$27 * qacc.buf[_bind$34];
              if (_bind$33 < 0 || _bind$33 >= qfrc.len) {
                $panic();
              }
              qfrc.buf[_bind$33] = _bind$35;
            }
          }
          _tmp$4 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const p = body.parent_id;
      if (p > 0) {
        const _bind$3 = data.xipos;
        if (b < 0 || b >= _bind$3.len) {
          $panic();
        }
        const _tmp$5 = _bind$3.buf[b];
        const _bind$4 = data.xipos;
        if (p < 0 || p >= _bind$4.len) {
          $panic();
        }
        const r_pb = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33sub(_tmp$5, _bind$4.buf[p]);
        if (p < 0 || p >= force.len) {
          $panic();
        }
        const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(force.buf[p], fb);
        if (p < 0 || p >= force.len) {
          $panic();
        }
        force.buf[p] = _bind$5;
        if (p < 0 || p >= torque.len) {
          $panic();
        }
        const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec33add(torque.buf[p], tb), _M0MP315Steve_2dStrange8moonmjcf6math3d4Vec35cross(r_pb, fb));
        if (p < 0 || p >= torque.len) {
          $panic();
        }
        torque.buf[p] = _bind$6;
      }
      _tmp$3 = b - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(qfrc);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics10rnea__bias(m, data, qvel) {
  const zero_acc = _M0MPC15array5Array4makeGdE(m.nv, 0);
  return _M0FP315Steve_2dStrange8moonmjcf8dynamics23rnea__inverse__dynamics(m, data, qvel, zero_acc);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics15gravity__forces(m, data) {
  const zeros = _M0MPC15array5Array4makeGdE(m.nv, 0);
  return _M0FP315Steve_2dStrange8moonmjcf8dynamics23rnea__inverse__dynamics(m, data, zeros, zeros);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics15solve__cholesky(mm, rhs) {
  const n = mm.nv;
  if (rhs.len !== n) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf8dynamics15solve__choleskyN6recordS4717, "dynamics/dynamics.mbt:252:5-252:46@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (n === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(new _M0TPB5ArrayGdE([], 0));
  }
  const l = _M0MPC15array5Array4makeGdE(Math.imul(n, n) | 0, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j <= i) {
          let sum = _M0MP315Steve_2dStrange8moonmjcf8dynamics10MassMatrix3get(mm, i, j);
          let _tmp$3 = 0;
          while (true) {
            const k = _tmp$3;
            if (k < j) {
              const _tmp$4 = sum;
              const _bind = (Math.imul(i, n) | 0) + k | 0;
              if (_bind < 0 || _bind >= l.len) {
                $panic();
              }
              const _tmp$5 = l.buf[_bind];
              const _bind$2 = (Math.imul(j, n) | 0) + k | 0;
              if (_bind$2 < 0 || _bind$2 >= l.len) {
                $panic();
              }
              sum = _tmp$4 - _tmp$5 * l.buf[_bind$2];
              _tmp$3 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (i === j) {
            if (sum <= 1e-15) {
              const _bind = `mass matrix is not positive definite at DOF ${_M0MPC13int3Int18to__string_2einner(i, 10)}`;
              const _bind$2 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "dynamics/dynamics.mbt:266:11-266:79@Steve-Strange/moonmjcf");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
            }
            const _bind = (Math.imul(i, n) | 0) + j | 0;
            const _bind$2 = Math.sqrt(sum);
            if (_bind < 0 || _bind >= l.len) {
              $panic();
            }
            l.buf[_bind] = _bind$2;
          } else {
            const _bind = (Math.imul(i, n) | 0) + j | 0;
            const _tmp$4 = sum;
            const _bind$2 = (Math.imul(j, n) | 0) + j | 0;
            if (_bind$2 < 0 || _bind$2 >= l.len) {
              $panic();
            }
            const _bind$3 = _tmp$4 / l.buf[_bind$2];
            if (_bind < 0 || _bind >= l.len) {
              $panic();
            }
            l.buf[_bind] = _bind$3;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const y = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      if (i < 0 || i >= rhs.len) {
        $panic();
      }
      let sum = rhs.buf[i];
      let _tmp$3 = 0;
      while (true) {
        const k = _tmp$3;
        if (k < i) {
          const _tmp$4 = sum;
          const _bind = (Math.imul(i, n) | 0) + k | 0;
          if (_bind < 0 || _bind >= l.len) {
            $panic();
          }
          const _tmp$5 = l.buf[_bind];
          if (k < 0 || k >= y.len) {
            $panic();
          }
          sum = _tmp$4 - _tmp$5 * y.buf[k];
          _tmp$3 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = sum;
      const _bind = (Math.imul(i, n) | 0) + i | 0;
      if (_bind < 0 || _bind >= l.len) {
        $panic();
      }
      const _bind$2 = _tmp$4 / l.buf[_bind];
      if (i < 0 || i >= y.len) {
        $panic();
      }
      y.buf[i] = _bind$2;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const x = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp$3 = n - 1 | 0;
  while (true) {
    const i = _tmp$3;
    if (i >= 0) {
      if (i < 0 || i >= y.len) {
        $panic();
      }
      let sum = y.buf[i];
      let _tmp$4 = i + 1 | 0;
      while (true) {
        const k = _tmp$4;
        if (k < n) {
          const _tmp$5 = sum;
          const _bind = (Math.imul(k, n) | 0) + i | 0;
          if (_bind < 0 || _bind >= l.len) {
            $panic();
          }
          const _tmp$6 = l.buf[_bind];
          if (k < 0 || k >= x.len) {
            $panic();
          }
          sum = _tmp$5 - _tmp$6 * x.buf[k];
          _tmp$4 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$5 = sum;
      const _bind = (Math.imul(i, n) | 0) + i | 0;
      if (_bind < 0 || _bind >= l.len) {
        $panic();
      }
      const _bind$2 = _tmp$5 / l.buf[_bind];
      if (i < 0 || i >= x.len) {
        $panic();
      }
      x.buf[i] = _bind$2;
      _tmp$3 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(x);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics15passive__forces(m, data, qvel) {
  if (qvel.len !== m.nv) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf8dynamics15passive__forcesN6recordS4755, "dynamics/dynamics.mbt:304:5-304:51@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const out = _M0MPC15array5Array4makeGdE(m.nv, 0);
  const _bind = m.joints;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const j = _bind$3[_];
      const da = j.dof_adr;
      const qa = j.qpos_adr;
      _L: {
        _L$2: {
          const _bind$4 = j.joint_type;
          switch (_bind$4) {
            case 3: {
              break _L$2;
            }
            case 2: {
              break _L$2;
            }
            case 1: {
              let _tmp$2 = 0;
              while (true) {
                const k = _tmp$2;
                if (k < 3) {
                  const _bind$5 = da + k | 0;
                  const _tmp$3 = -j.damping;
                  const _bind$6 = da + k | 0;
                  if (_bind$6 < 0 || _bind$6 >= qvel.len) {
                    $panic();
                  }
                  const _bind$7 = _tmp$3 * qvel.buf[_bind$6];
                  if (_bind$5 < 0 || _bind$5 >= out.len) {
                    $panic();
                  }
                  out.buf[_bind$5] = _bind$7;
                  _tmp$2 = k + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              break;
            }
            default: {
              let _tmp$3 = 0;
              while (true) {
                const k = _tmp$3;
                if (k < 6) {
                  const _bind$5 = da + k | 0;
                  const _tmp$4 = -j.damping;
                  const _bind$6 = da + k | 0;
                  if (_bind$6 < 0 || _bind$6 >= qvel.len) {
                    $panic();
                  }
                  const _bind$7 = _tmp$4 * qvel.buf[_bind$6];
                  if (_bind$5 < 0 || _bind$5 >= out.len) {
                    $panic();
                  }
                  out.buf[_bind$5] = _bind$7;
                  _tmp$3 = k + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
          }
          break _L;
        }
        let spring;
        if (j.stiffness !== 0) {
          const _tmp$2 = -j.stiffness;
          const _bind$4 = data.qpos;
          if (qa < 0 || qa >= _bind$4.len) {
            $panic();
          }
          spring = _tmp$2 * (_bind$4.buf[qa] - j.springref);
        } else {
          spring = 0;
        }
        const _tmp$2 = -j.damping;
        if (da < 0 || da >= qvel.len) {
          $panic();
        }
        const damp = _tmp$2 * qvel.buf[da];
        const _bind$4 = spring + damp;
        if (da < 0 || da >= out.len) {
          $panic();
        }
        out.buf[da] = _bind$4;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics11parse__prm3(extra, key, d0, d1, d2) {
  const _bind = _M0MPB3Map3getGssE(extra, key);
  if (_bind === undefined) {
    return { _0: d0, _1: d1, _2: d2 };
  } else {
    const _Some = _bind;
    const _s = _Some;
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_s);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          v = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      v = new _M0TPB5ArrayGdE([], 0);
    }
    let a;
    if (v.len >= 1) {
      if (0 >= v.len) {
        $panic();
      }
      a = v.buf[0];
    } else {
      a = d0;
    }
    let b;
    if (v.len >= 2) {
      if (1 >= v.len) {
        $panic();
      }
      b = v.buf[1];
    } else {
      b = d1;
    }
    let c;
    if (v.len >= 3) {
      if (2 >= v.len) {
        $panic();
      }
      c = v.buf[2];
    } else {
      c = d2;
    }
    return { _0: a, _1: b, _2: c };
  }
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics16actuator__forces(m, data, qvel, ctrl) {
  const out = _M0MPC15array5Array4makeGdE(m.nv, 0);
  if (m.actuators.len === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
  }
  if (ctrl.len > 0 && ctrl.len !== m.actuators.len) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf8dynamics16actuator__forcesN6recordS4801, "dynamics/dynamics.mbt:380:5-380:54@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < m.actuators.len) {
      _L: {
        const _bind = m.actuators;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const act = _bind.buf[i];
        if (act.kind === "muscle" || _M0MPB3Map8containsGssE(act.extra_attrs, "cranksite")) {
          break _L;
        }
        let raw_u;
        if (i < ctrl.len) {
          if (i < 0 || i >= ctrl.len) {
            $panic();
          }
          raw_u = ctrl.buf[i];
        } else {
          raw_u = 0;
        }
        let u;
        if (act.ctrl_limited) {
          const _p = act.ctrl_min;
          const _p$2 = act.ctrl_max;
          u = raw_u < _p ? _p : raw_u > _p$2 ? _p$2 : raw_u;
        } else {
          u = raw_u;
        }
        let g0;
        if (act.gear.len > 0) {
          const _bind$2 = act.gear;
          if (0 >= _bind$2.len) {
            $panic();
          }
          g0 = _bind$2.buf[0];
        } else {
          g0 = 1;
        }
        let length;
        let vel;
        _L$2: {
          if (act.target_type === "joint") {
            const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf5model7MjModel9joint__id(m, act.target_name);
            if (_bind$2 === undefined) {
              length = 0;
              vel = 0;
              break _L$2;
            } else {
              const _Some = _bind$2;
              const _jid = _Some;
              const _bind$3 = m.joints;
              if (_jid < 0 || _jid >= _bind$3.len) {
                $panic();
              }
              const j = _bind$3.buf[_jid];
              if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 2)) {
                const _bind$4 = data.qpos;
                const _bind$5 = j.qpos_adr;
                if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
                  $panic();
                }
                const _tmp$2 = g0 * _bind$4.buf[_bind$5];
                const _bind$6 = j.dof_adr;
                if (_bind$6 < 0 || _bind$6 >= qvel.len) {
                  $panic();
                }
                length = _tmp$2;
                vel = g0 * qvel.buf[_bind$6];
                break _L$2;
              } else {
                length = 0;
                vel = 0;
                break _L$2;
              }
            }
          } else {
            if (act.target_type === "tendon") {
              let tl = 0;
              let tv = 0;
              const _bind$2 = m.tendons;
              const _bind$3 = _bind$2.len;
              const _bind$4 = _bind$2.buf;
              let _tmp$2 = 0;
              while (true) {
                const _ = _tmp$2;
                if (_ < _bind$3) {
                  const t = _bind$4[_];
                  if (t.name === act.target_name && t.kind === "fixed") {
                    const _bind$5 = t.terms;
                    const _bind$6 = _bind$5.len;
                    const _bind$7 = _bind$5.buf;
                    let _tmp$3 = 0;
                    while (true) {
                      const _$2 = _tmp$3;
                      if (_$2 < _bind$6) {
                        const tm = _bind$7[_$2];
                        if (tm.kind === "joint") {
                          const _bind$8 = _M0MP315Steve_2dStrange8moonmjcf5model7MjModel9joint__id(m, tm.target_name);
                          if (_bind$8 === undefined) {
                          } else {
                            const _Some = _bind$8;
                            const _jid = _Some;
                            const _bind$9 = m.joints;
                            if (_jid < 0 || _jid >= _bind$9.len) {
                              $panic();
                            }
                            const j = _bind$9.buf[_jid];
                            if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 2)) {
                              const _tmp$4 = tl;
                              const _tmp$5 = tm.coef;
                              const _bind$10 = data.qpos;
                              const _bind$11 = j.qpos_adr;
                              if (_bind$11 < 0 || _bind$11 >= _bind$10.len) {
                                $panic();
                              }
                              tl = _tmp$4 + _tmp$5 * _bind$10.buf[_bind$11];
                              const _tmp$6 = tv;
                              const _tmp$7 = tm.coef;
                              const _bind$12 = j.dof_adr;
                              if (_bind$12 < 0 || _bind$12 >= qvel.len) {
                                $panic();
                              }
                              tv = _tmp$6 + _tmp$7 * qvel.buf[_bind$12];
                            }
                          }
                        }
                        _tmp$3 = _$2 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                  _tmp$2 = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              length = g0 * tl;
              vel = g0 * tv;
              break _L$2;
            } else {
              length = 0;
              vel = 0;
              break _L$2;
            }
          }
        }
        const _bind$2 = act.kind;
        let raw_frc;
        switch (_bind$2) {
          case "position": {
            const _bind$3 = _M0MPB3Map3getGssE(act.extra_attrs, "kp");
            let kp;
            if (_bind$3 === undefined) {
              kp = 1;
            } else {
              const _Some = _bind$3;
              const _s = _Some;
              let _try_err;
              _L$3: {
                _L$4: {
                  const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_s);
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    kp = _ok._0;
                  } else {
                    const _err = _bind$4;
                    _try_err = _err._0;
                    break _L$4;
                  }
                  break _L$3;
                }
                kp = 1;
              }
            }
            const _bind$4 = _M0MPB3Map3getGssE(act.extra_attrs, "kv");
            let kv;
            if (_bind$4 === undefined) {
              kv = 0;
            } else {
              const _Some = _bind$4;
              const _s = _Some;
              let _try_err;
              _L$3: {
                _L$4: {
                  const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_s);
                  if (_bind$5.$tag === 1) {
                    const _ok = _bind$5;
                    kv = _ok._0;
                  } else {
                    const _err = _bind$5;
                    _try_err = _err._0;
                    break _L$4;
                  }
                  break _L$3;
                }
                kv = 0;
              }
            }
            raw_frc = kp * u - kp * length - kv * vel;
            break;
          }
          case "velocity": {
            const _bind$5 = _M0MPB3Map3getGssE(act.extra_attrs, "kv");
            let kv$2;
            if (_bind$5 === undefined) {
              kv$2 = 1;
            } else {
              const _Some = _bind$5;
              const _s = _Some;
              let _try_err;
              _L$3: {
                _L$4: {
                  const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_s);
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    kv$2 = _ok._0;
                  } else {
                    const _err = _bind$6;
                    _try_err = _err._0;
                    break _L$4;
                  }
                  break _L$3;
                }
                kv$2 = 1;
              }
            }
            raw_frc = kv$2 * u - kv$2 * vel;
            break;
          }
          case "general": {
            const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf8dynamics11parse__prm3(act.extra_attrs, "gainprm", 1, 0, 0);
            const _gp0 = _bind$6._0;
            const _gp1 = _bind$6._1;
            const _gp2 = _bind$6._2;
            const _bind$7 = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(act.extra_attrs, "gaintype"), "fixed");
            let gain;
            if (_bind$7 === "affine") {
              gain = _gp0 + _gp1 * length + _gp2 * vel;
            } else {
              gain = _gp0;
            }
            const _bind$8 = _M0MPC16option6Option10unwrap__orGRPB3MapGssEE(_M0MPB3Map3getGssE(act.extra_attrs, "biastype"), "none");
            let bias_val;
            if (_bind$8 === "affine") {
              const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf8dynamics11parse__prm3(act.extra_attrs, "biasprm", 0, 0, 0);
              const _bp0 = _bind$9._0;
              const _bp1 = _bind$9._1;
              const _bp2 = _bind$9._2;
              bias_val = _bp0 + _bp1 * length + _bp2 * vel;
            } else {
              bias_val = 0;
            }
            raw_frc = gain * u + bias_val;
            break;
          }
          default: {
            raw_frc = u;
          }
        }
        let frc;
        if (act.force_limited) {
          const _p = act.force_min;
          const _p$2 = act.force_max;
          frc = raw_frc < _p ? _p : raw_frc > _p$2 ? _p$2 : raw_frc;
        } else {
          frc = raw_frc;
        }
        if (act.target_type === "joint") {
          const _bind$9 = _M0MP315Steve_2dStrange8moonmjcf5model7MjModel9joint__id(m, act.target_name);
          if (_bind$9 === undefined) {
          } else {
            const _Some = _bind$9;
            const _jid = _Some;
            const _bind$10 = m.joints;
            if (_jid < 0 || _jid >= _bind$10.len) {
              $panic();
            }
            const j = _bind$10.buf[_jid];
            if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 2)) {
              const _bind$11 = j.dof_adr;
              const _bind$12 = j.dof_adr;
              if (_bind$12 < 0 || _bind$12 >= out.len) {
                $panic();
              }
              const _bind$13 = out.buf[_bind$12] + g0 * frc;
              if (_bind$11 < 0 || _bind$11 >= out.len) {
                $panic();
              }
              out.buf[_bind$11] = _bind$13;
            }
          }
        } else {
          if (act.target_type === "tendon") {
            const _bind$9 = m.tendons;
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$10) {
                const t = _bind$11[_];
                if (t.name === act.target_name && t.kind === "fixed") {
                  const _bind$12 = t.terms;
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$3 = 0;
                  while (true) {
                    const _$2 = _tmp$3;
                    if (_$2 < _bind$13) {
                      const tm = _bind$14[_$2];
                      if (tm.kind === "joint") {
                        const _bind$15 = _M0MP315Steve_2dStrange8moonmjcf5model7MjModel9joint__id(m, tm.target_name);
                        if (_bind$15 === undefined) {
                        } else {
                          const _Some = _bind$15;
                          const _jid = _Some;
                          const _bind$16 = m.joints;
                          if (_jid < 0 || _jid >= _bind$16.len) {
                            $panic();
                          }
                          const j = _bind$16.buf[_jid];
                          if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 2)) {
                            const _bind$17 = j.dof_adr;
                            const _bind$18 = j.dof_adr;
                            if (_bind$18 < 0 || _bind$18 >= out.len) {
                              $panic();
                            }
                            const _bind$19 = out.buf[_bind$18] + g0 * tm.coef * frc;
                            if (_bind$17 < 0 || _bind$17 >= out.len) {
                              $panic();
                            }
                            out.buf[_bind$17] = _bind$19;
                          }
                        }
                      }
                      _tmp$3 = _$2 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics25forward__dynamics_2einner(m, data, qvel, ctrl, qfrc_applied) {
  const nv = m.nv;
  if (qvel.len !== nv) {
    const _bind = _M0FPB4failGuE(_M0FP315Steve_2dStrange8moonmjcf8dynamics25forward__dynamics_2einnerN6recordS4910, "dynamics/dynamics.mbt:532:5-532:53@Steve-Strange/moonmjcf");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics12mass__matrix(m, data);
  let mm;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    mm = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8dynamics10rnea__bias(m, data, qvel);
  let bias;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    bias = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf8dynamics15passive__forces(m, data, qvel);
  let passive;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    passive = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf8dynamics16actuator__forces(m, data, qvel, ctrl);
  let act;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    act = _ok._0;
  } else {
    return _bind$4;
  }
  const rhs = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < nv) {
      let app;
      if (i < qfrc_applied.len) {
        if (i < 0 || i >= qfrc_applied.len) {
          $panic();
        }
        app = qfrc_applied.buf[i];
      } else {
        app = 0;
      }
      if (i < 0 || i >= passive.len) {
        $panic();
      }
      const _tmp$2 = passive.buf[i];
      if (i < 0 || i >= act.len) {
        $panic();
      }
      const _tmp$3 = _tmp$2 + act.buf[i] + app;
      if (i < 0 || i >= bias.len) {
        $panic();
      }
      const _bind$5 = _tmp$3 - bias.buf[i];
      if (i < 0 || i >= rhs.len) {
        $panic();
      }
      rhs.buf[i] = _bind$5;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP315Steve_2dStrange8moonmjcf8dynamics15solve__cholesky(mm, rhs);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics17forward__dynamics(m, data, qvel, ctrl$46$opt, qfrc_applied$46$opt) {
  let ctrl;
  if (ctrl$46$opt === undefined) {
    ctrl = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _Some = ctrl$46$opt;
    ctrl = _Some;
  }
  let qfrc_applied;
  if (qfrc_applied$46$opt === undefined) {
    qfrc_applied = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _Some = qfrc_applied$46$opt;
    qfrc_applied = _Some;
  }
  return _M0FP315Steve_2dStrange8moonmjcf8dynamics25forward__dynamics_2einner(m, data, qvel, ctrl, qfrc_applied);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics15kinetic__energy(m, data, qvel) {
  const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics12mass__matrix(m, data);
  let mm;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    mm = _ok._0;
  } else {
    return _bind;
  }
  let ke = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < m.nv) {
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < m.nv) {
          const _tmp$3 = ke;
          if (i < 0 || i >= qvel.len) {
            $panic();
          }
          const _tmp$4 = qvel.buf[i] * _M0MP315Steve_2dStrange8moonmjcf8dynamics10MassMatrix3get(mm, i, j);
          if (j < 0 || j >= qvel.len) {
            $panic();
          }
          ke = _tmp$3 + _tmp$4 * qvel.buf[j];
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(0.5 * ke);
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics17potential__energy(m, data) {
  let pe = 0;
  let _tmp = 1;
  while (true) {
    const b = _tmp;
    if (b < m.bodies.len) {
      const _bind = m.bodies;
      if (b < 0 || b >= _bind.len) {
        $panic();
      }
      const body = _bind.buf[b];
      if (body.mass > 0) {
        const _tmp$2 = pe;
        const _tmp$3 = body.mass;
        const _p = m.option.gravity;
        const _bind$2 = data.xipos;
        if (b < 0 || b >= _bind$2.len) {
          $panic();
        }
        const _p$2 = _bind$2.buf[b];
        pe = _tmp$2 - _tmp$3 * (_p.x * _p$2.x + _p.y * _p$2.y + _p.z * _p$2.z);
      }
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = m.joints;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const j = _bind$3[_];
      if (j.stiffness !== 0 && (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 3) || _M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 2))) {
        const _bind$4 = data.qpos;
        const _bind$5 = j.qpos_adr;
        if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
          $panic();
        }
        const dx = _bind$4.buf[_bind$5] - j.springref;
        pe = pe + 0.5 * j.stiffness * dx * dx;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return pe;
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics17step__rk4_2einner(m, qpos, qvel, dt, ctrl) {
  const nv = m.nv;
  const _bind = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, qpos);
  let d1;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    d1 = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8dynamics17forward__dynamics(m, d1, qvel, ctrl, undefined);
  let a1;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    a1 = _ok._0;
  } else {
    return _bind$2;
  }
  const v1 = _M0MPC15array5Array4copyGdE(qvel);
  const _bind$3 = _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__pos(m, qpos, v1, 0.5 * dt);
  let q2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    q2 = _ok._0;
  } else {
    return _bind$3;
  }
  const v2 = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < nv) {
      if (i < 0 || i >= qvel.len) {
        $panic();
      }
      const _tmp$2 = qvel.buf[i];
      const _tmp$3 = 0.5 * dt;
      if (i < 0 || i >= a1.len) {
        $panic();
      }
      const _bind$4 = _tmp$2 + _tmp$3 * a1.buf[i];
      if (i < 0 || i >= v2.len) {
        $panic();
      }
      v2.buf[i] = _bind$4;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, q2);
  let d2;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    d2 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf8dynamics17forward__dynamics(m, d2, v2, ctrl, undefined);
  let a2;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    a2 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__pos(m, qpos, v2, 0.5 * dt);
  let q3;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    q3 = _ok._0;
  } else {
    return _bind$6;
  }
  const v3 = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < nv) {
      if (i < 0 || i >= qvel.len) {
        $panic();
      }
      const _tmp$3 = qvel.buf[i];
      const _tmp$4 = 0.5 * dt;
      if (i < 0 || i >= a2.len) {
        $panic();
      }
      const _bind$7 = _tmp$3 + _tmp$4 * a2.buf[i];
      if (i < 0 || i >= v3.len) {
        $panic();
      }
      v3.buf[i] = _bind$7;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, q3);
  let d3;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    d3 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf8dynamics17forward__dynamics(m, d3, v3, ctrl, undefined);
  let a3;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    a3 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__pos(m, qpos, v3, dt);
  let q4;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    q4 = _ok._0;
  } else {
    return _bind$9;
  }
  const v4 = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < nv) {
      if (i < 0 || i >= qvel.len) {
        $panic();
      }
      const _tmp$4 = qvel.buf[i];
      if (i < 0 || i >= a3.len) {
        $panic();
      }
      const _bind$10 = _tmp$4 + dt * a3.buf[i];
      if (i < 0 || i >= v4.len) {
        $panic();
      }
      v4.buf[i] = _bind$10;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, q4);
  let d4;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    d4 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP315Steve_2dStrange8moonmjcf8dynamics17forward__dynamics(m, d4, v4, ctrl, undefined);
  let a4;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    a4 = _ok._0;
  } else {
    return _bind$11;
  }
  const v_eff = _M0MPC15array5Array4makeGdE(nv, 0);
  const next_v = _M0MPC15array5Array4makeGdE(nv, 0);
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < nv) {
      if (i < 0 || i >= v1.len) {
        $panic();
      }
      const _tmp$5 = v1.buf[i];
      if (i < 0 || i >= v2.len) {
        $panic();
      }
      const _tmp$6 = _tmp$5 + 2 * v2.buf[i];
      if (i < 0 || i >= v3.len) {
        $panic();
      }
      const _tmp$7 = _tmp$6 + 2 * v3.buf[i];
      if (i < 0 || i >= v4.len) {
        $panic();
      }
      const _bind$12 = (_tmp$7 + v4.buf[i]) / 6;
      if (i < 0 || i >= v_eff.len) {
        $panic();
      }
      v_eff.buf[i] = _bind$12;
      if (i < 0 || i >= qvel.len) {
        $panic();
      }
      const _tmp$8 = qvel.buf[i];
      if (i < 0 || i >= a1.len) {
        $panic();
      }
      const _tmp$9 = a1.buf[i];
      if (i < 0 || i >= a2.len) {
        $panic();
      }
      const _tmp$10 = _tmp$9 + 2 * a2.buf[i];
      if (i < 0 || i >= a3.len) {
        $panic();
      }
      const _tmp$11 = _tmp$10 + 2 * a3.buf[i];
      if (i < 0 || i >= a4.len) {
        $panic();
      }
      const _bind$13 = _tmp$8 + dt * (_tmp$11 + a4.buf[i]) / 6;
      if (i < 0 || i >= next_v.len) {
        $panic();
      }
      next_v.buf[i] = _bind$13;
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$12 = _M0FP315Steve_2dStrange8moonmjcf10kinematics14integrate__pos(m, qpos, v_eff, dt);
  let next_q;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    next_q = _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGURPB5ArrayGdERPB5ArrayGdEERPC15error5ErrorE2Ok({ _0: next_q, _1: next_v });
}
function _M0FP315Steve_2dStrange8moonmjcf8dynamics9step__rk4(m, qpos, qvel, dt, ctrl$46$opt) {
  let ctrl;
  if (ctrl$46$opt === undefined) {
    ctrl = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _Some = ctrl$46$opt;
    ctrl = _Some;
  }
  return _M0FP315Steve_2dStrange8moonmjcf8dynamics17step__rk4_2einner(m, qpos, qvel, dt, ctrl);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(x) {
  const clean = (x < 0 ? -x : x) < 1e-15 ? 0 : x;
  return String(clean);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(v) {
  return `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(v.x)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(v.y)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(v.z)}`;
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__quat(q) {
  const c = _M0MP315Steve_2dStrange8moonmjcf6math3d4Quat9canonical(q);
  return `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(c.w)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(c.x)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(c.y)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(c.z)}`;
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(arr) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < arr.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      }
      if (i < 0 || i >= arr.len) {
        $panic();
      }
      const _p = _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(arr.buf[i]);
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize4attr(name, value) {
  return new _M0TP315Steve_2dStrange8moonmjcf3xml7XmlAttr(name, value, _M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan7unknownN6recordS2498);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize16build__geom__xml(g) {
  const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
  const _p = g.name;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", g.name));
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("type", _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind7as__str(g.kind)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("pos", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(g.pos)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("quat", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__quat(g.quat)));
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          _L$5: {
            _L$6: {
              const _bind = g.kind;
              switch (_bind) {
                case 1: {
                  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(g.size.x)));
                  break;
                }
                case 2: {
                  break _L$6;
                }
                case 4: {
                  break _L$6;
                }
                case 5: {
                  break _L$4;
                }
                case 3: {
                  break _L$4;
                }
                case 0: {
                  break _L$4;
                }
                case 6: {
                  break _L$2;
                }
                default: {
                  break _L$2;
                }
              }
              break _L$5;
            }
            _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(g.size.x)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(g.size.y)}`));
          }
          break _L$3;
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(g.size)));
      }
      break _L;
    }
    const _p$3 = g.mesh_name;
    const _p$4 = "";
    if (!(_p$3 === _p$4)) {
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("mesh", g.mesh_name));
    }
  }
  if (g.group !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("group", _M0MPC13int3Int18to__string_2einner(g.group, 10)));
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("contype", _M0MPC13int3Int18to__string_2einner(g.contype, 10)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("conaffinity", _M0MPC13int3Int18to__string_2einner(g.conaffinity, 10)));
  const _bind = g.mass;
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _ms = _Some._0;
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("mass", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(_ms)));
  } else {
    if (g.density !== 1000) {
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("density", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(g.density)));
    }
  }
  if (g.rgba.len === 4) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("rgba", _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(g.rgba)));
  }
  return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("geom", attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize16build__site__xml(s) {
  const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
  const _p = s.name;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", s.name));
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("type", _M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind7as__str(s.kind)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("pos", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(s.pos)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("quat", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__quat(s.quat)));
  _L: {
    _L$2: {
      const _bind = s.kind;
      switch (_bind) {
        case 1: {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(s.size.x)));
          break;
        }
        case 2: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
        default: {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(s.size)));
        }
      }
      break _L;
    }
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("size", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(s.size.x)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(s.size.y)}`));
  }
  if (s.group !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("group", _M0MPC13int3Int18to__string_2einner(s.group, 10)));
  }
  return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("site", attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize17build__joint__xml(j) {
  if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 0)) {
    const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
    const _p = j.name;
    const _p$2 = "";
    if (!(_p === _p$2)) {
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", j.name));
    }
    return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("freejoint", attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined);
  }
  const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
  const _p = j.name;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", j.name));
  }
  const _bind = j.joint_type;
  let jtype_str;
  switch (_bind) {
    case 3: {
      jtype_str = "hinge";
      break;
    }
    case 2: {
      jtype_str = "slide";
      break;
    }
    case 1: {
      jtype_str = "ball";
      break;
    }
    default: {
      jtype_str = "free";
    }
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("type", jtype_str));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("pos", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(j.pos)));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf5model9JointTypeE(j.joint_type, 1)) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("axis", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(j.axis)));
  }
  if (j.limited) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("limited", "true"));
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("range", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.range_min)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.range_max)}`));
  } else {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("limited", "false"));
  }
  if (j.ref_val !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("ref", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.ref_val)));
  }
  if (j.springref !== j.ref_val) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("springref", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.springref)));
  }
  if (j.damping !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("damping", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.damping)));
  }
  if (j.stiffness !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("stiffness", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.stiffness)));
  }
  if (j.armature !== 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("armature", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(j.armature)));
  }
  return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("joint", attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize16build__body__xml(m, body_id) {
  const _bind = m.bodies;
  if (body_id < 0 || body_id >= _bind.len) {
    $panic();
  }
  const b = _bind.buf[body_id];
  const attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
  const _p = b.name;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", b.name));
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("pos", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(b.pos)));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("quat", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__quat(b.quat)));
  const children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
  if (b.mass > 0) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("inertial", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("pos", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(b.ipos)), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("quat", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__quat(b.iquat)), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("mass", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(b.mass)), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("diaginertia", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(b.inertia))], 4), new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
  }
  let _tmp = b.jnt_start;
  while (true) {
    const j = _tmp;
    if (j < (b.jnt_start + b.jnt_num | 0)) {
      const _bind$2 = m.joints;
      if (j < 0 || j >= _bind$2.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf9serialize17build__joint__xml(_bind$2.buf[j]));
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = m.geoms;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const g = _bind$4[_];
      if (g.body_id === body_id && (_M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(g.kind, 6) && _M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(g.kind, 7))) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__geom__xml(g));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = m.sites;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const s = _bind$7[_];
      if (s.body_id === body_id) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__site__xml(s));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$4 = 1;
  while (true) {
    const cid = _tmp$4;
    if (cid < m.bodies.len) {
      const _bind$8 = m.bodies;
      if (cid < 0 || cid >= _bind$8.len) {
        $panic();
      }
      if (_bind$8.buf[cid].parent_id === body_id) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__body__xml(m, cid));
      }
      _tmp$4 = cid + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("body", attrs, children, undefined);
}
function _M0FP315Steve_2dStrange8moonmjcf9serialize18to__canonical__xml(m) {
  const root_children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("compiler", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("angle", "radian"), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("coordinate", "local"), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("autolimits", "true"), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("inertiafromgeom", "auto")], 4), new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("option", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("timestep", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(m.option.timestep)), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("gravity", _M0FP315Steve_2dStrange8moonmjcf9serialize9fmt__vec3(m.option.gravity)), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("integrator", m.option.integrator)], 3), new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
  const wb_children = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
  const _bind = m.geoms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const g = _bind$3[_];
      if (g.body_id === 0 && (_M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(g.kind, 6) && _M0IP016_24default__implPB2Eq10not__equalGRP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKindE(g.kind, 7))) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(wb_children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__geom__xml(g));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = m.sites;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const s = _bind$6[_];
      if (s.body_id === 0) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(wb_children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__site__xml(s));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = 1;
  while (true) {
    const bid = _tmp$3;
    if (bid < m.bodies.len) {
      const _bind$7 = m.bodies;
      if (bid < 0 || bid >= _bind$7.len) {
        $panic();
      }
      if (_bind$7.buf[bid].parent_id === 0) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(wb_children, _M0FP315Steve_2dStrange8moonmjcf9serialize16build__body__xml(m, bid));
      }
      _tmp$3 = bid + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("worldbody", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0), wb_children, undefined));
  if (m.tendons.len > 0) {
    const t_elems = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
    const _bind$7 = m.tendons;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$8) {
        const t = _bind$9[_];
        const t_attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
        const _p = t.name;
        const _p$2 = "";
        if (!(_p === _p$2)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(t_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", t.name));
        }
        if (t.limited) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(t_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("limited", "true"));
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(t_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("range", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(t.range_min)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(t.range_max)}`));
        }
        const term_elems = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
        const _bind$10 = t.terms;
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$11) {
            const tm = _bind$12[_$2];
            if (tm.kind === "joint") {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(term_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("joint", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("joint", tm.target_name), _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("coef", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(tm.coef))], 2), new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
            } else {
              if (tm.kind === "site") {
                _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(term_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("site", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("site", tm.target_name)], 1), new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
              } else {
                if (tm.kind === "geom") {
                  const g_attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("geom", tm.target_name)], 1);
                  const _p$3 = tm.sidesite;
                  const _p$4 = "";
                  if (!(_p$3 === _p$4)) {
                    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(g_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("sidesite", tm.sidesite));
                  }
                  _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(term_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("geom", g_attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
                }
              }
            }
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(t_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new(t.kind, t_attrs, term_elems, undefined));
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("tendon", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0), t_elems, undefined));
  }
  if (m.actuators.len > 0) {
    const a_elems = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
    const _bind$7 = m.actuators;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$8) {
        const a = _bind$9[_];
        const a_attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
        const _p = a.name;
        const _p$2 = "";
        if (!(_p === _p$2)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", a.name));
        }
        let _tmp$5;
        const _p$3 = a.target_type;
        const _p$4 = "";
        if (!(_p$3 === _p$4)) {
          const _p$5 = a.target_name;
          const _p$6 = "";
          _tmp$5 = !(_p$5 === _p$6);
        } else {
          _tmp$5 = false;
        }
        if (_tmp$5) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr(a.target_type, a.target_name));
        }
        if (a.gear.len > 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("gear", _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(a.gear)));
        }
        if (a.ctrl_limited) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("ctrllimited", "true"));
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("ctrlrange", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(a.ctrl_min)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(a.ctrl_max)}`));
        }
        if (a.force_limited) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("forcelimited", "true"));
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("forcerange", `${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(a.force_min)} ${_M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(a.force_max)}`));
        }
        let extra_keys_buf = ["cranksite", "slidersite", "cranklength", "jointinparent", "kp", "kv", "dyntype", "gaintype", "biastype", "dynprm", "gainprm", "biasprm", "lengthrange", "force", "scale", "range", "timeconst"];
        let extra_keys_len = 17;
        const _bind$10 = extra_keys_len;
        const _bind$11 = extra_keys_buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$10) {
            const ek = _bind$11[_$2];
            const _bind$12 = _M0MPB3Map3getGssE(a.extra_attrs, ek);
            if (_bind$12 === undefined) {
            } else {
              const _Some = _bind$12;
              const _ev = _Some;
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr(ek, _ev));
            }
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(a_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new(a.kind, a_attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("actuator", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0), a_elems, undefined));
  }
  if (m.keyframes.len > 0) {
    const k_elems = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0);
    const _bind$7 = m.keyframes;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$8) {
        const k = _bind$9[_];
        const k_attrs = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0);
        const _p = k.name;
        const _p$2 = "";
        if (!(_p === _p$2)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("name", k.name));
        }
        if (k.time !== 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("time", _M0FP315Steve_2dStrange8moonmjcf9serialize8fmt__num(k.time)));
        }
        if (k.qpos.len > 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("qpos", _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(k.qpos)));
        }
        if (k.qvel.len > 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("qvel", _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(k.qvel)));
        }
        if (k.ctrl.len > 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_attrs, _M0FP315Steve_2dStrange8moonmjcf9serialize4attr("ctrl", _M0FP315Steve_2dStrange8moonmjcf9serialize12fmt__doubles(k.ctrl)));
        }
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(k_elems, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("key", k_attrs, new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml10XmlElementE([], 0), undefined));
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(root_children, _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("keyframe", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([], 0), k_elems, undefined));
  }
  const root = _M0MP315Steve_2dStrange8moonmjcf3xml10XmlElement3new("mujoco", new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf3xml7XmlAttrE([_M0FP315Steve_2dStrange8moonmjcf9serialize4attr("model", m.name)], 1), root_children, undefined);
  return _M0FP315Steve_2dStrange8moonmjcf3xml19serialize__document(root);
}
function _M0IP315Steve_2dStrange8moonmjcf8validate8SeverityPB2Eq5equal(_x_101, _x_102) {
  if (_x_101 === 0) {
    if (_x_102 === 0) {
      return true;
    } else {
      return false;
    }
  } else {
    if (_x_102 === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport12error__count(self) {
  let n = 0;
  const _bind = self.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      if (_M0IP315Steve_2dStrange8moonmjcf8validate8SeverityPB2Eq5equal(d.severity, 0)) {
        n = n + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport14warning__count(self) {
  let n = 0;
  const _bind = self.diagnostics;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const d = _bind$3[_];
      if (_M0IP315Steve_2dStrange8moonmjcf8validate8SeverityPB2Eq5equal(d.severity, 1)) {
        n = n + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n;
}
function _M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport9is__valid(self) {
  return _M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport12error__count(self) === 0;
}
function _M0FP315Steve_2dStrange8moonmjcf8validate25collect__defined__classes(defs, out, diags) {
  const _bind = defs.len;
  const _bind$2 = defs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      const _p = d.class_name;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        let _tmp$2;
        if (_M0MPB3Map8containsGsbE(out, d.class_name)) {
          const _p$3 = d.class_name;
          const _p$4 = "main";
          _tmp$2 = !(_p$3 === _p$4);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ009", 0, `duplicate <default> class name '${d.class_name}'`, d.span));
        }
        _M0MPB3Map3setGsbE(out, d.class_name, true);
      }
      _M0FP315Steve_2dStrange8moonmjcf8validate25collect__defined__classes(d.children, out, diags);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf8validate16check__raw__tree(node, classes, meshes, materials, names_by_ns, autolimits, diags) {
  const _bind = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "class");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _c = _Some;
    if (!_M0MPB3Map8containsGsbE(classes, _c)) {
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `undefined default class '${_c}' on <${node.tag}>`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "class")));
    }
  }
  const _bind$2 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "childclass");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _c = _Some;
    if (!_M0MPB3Map8containsGsbE(classes, _c)) {
      _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `undefined childclass '${_c}' on <${node.tag}>`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "childclass")));
    }
  }
  const _bind$3 = node.tag;
  let ns;
  switch (_bind$3) {
    case "body": {
      ns = "body";
      break;
    }
    case "joint": {
      ns = "joint";
      break;
    }
    case "freejoint": {
      ns = "joint";
      break;
    }
    case "geom": {
      ns = "geom";
      break;
    }
    case "site": {
      ns = "site";
      break;
    }
    case "camera": {
      ns = "camera";
      break;
    }
    case "light": {
      ns = "light";
      break;
    }
    default: {
      ns = "";
    }
  }
  const _p = "";
  if (!(ns === _p)) {
    const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "name");
    if (_bind$4 === undefined) {
    } else {
      const _Some = _bind$4;
      const _nm = _Some;
      const _p$2 = "";
      if (!(_nm === _p$2)) {
        const _bind$5 = _M0MPB3Map3getGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(names_by_ns, ns);
        let map;
        if (_bind$5 === undefined) {
          const _bind$6 = [];
          const m = _M0MPB3Map3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(new _M0TPB9ArrayViewGUsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(_bind$6, 0, 0), undefined);
          _M0MPB3Map3setGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(names_by_ns, ns, m);
          map = m;
        } else {
          const _Some$2 = _bind$5;
          map = _Some$2;
        }
        if (_M0MPB3Map8containsGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(map, _nm)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ009", 0, `duplicate ${ns} name '${_nm}'`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "name")));
        } else {
          _M0MPB3Map3setGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanE(map, _nm, node.span);
        }
      }
    }
  }
  let orient_cnt = 0;
  if (_M0MPB3Map8containsGssE(node.attrs, "quat")) {
    orient_cnt = orient_cnt + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(node.attrs, "axisangle")) {
    orient_cnt = orient_cnt + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(node.attrs, "euler")) {
    orient_cnt = orient_cnt + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(node.attrs, "xyaxes")) {
    orient_cnt = orient_cnt + 1 | 0;
  }
  if (_M0MPB3Map8containsGssE(node.attrs, "zaxis")) {
    orient_cnt = orient_cnt + 1 | 0;
  }
  if (orient_cnt > 1) {
    _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ002", 0, `multiple mutually exclusive orientation attributes on <${node.tag}>`, node.span));
  }
  const _bind$4 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "quat");
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _qs = _Some;
    let v;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$5 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_qs);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v = _ok._0;
        } else {
          const _err = _bind$5;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      v = new _M0TPB5ArrayGdE([], 0);
    }
    if (v.len === 4) {
      if (0 >= v.len) {
        $panic();
      }
      const _tmp = v.buf[0];
      if (0 >= v.len) {
        $panic();
      }
      const _tmp$2 = _tmp * v.buf[0];
      if (1 >= v.len) {
        $panic();
      }
      const _tmp$3 = v.buf[1];
      if (1 >= v.len) {
        $panic();
      }
      const _tmp$4 = _tmp$2 + _tmp$3 * v.buf[1];
      if (2 >= v.len) {
        $panic();
      }
      const _tmp$5 = v.buf[2];
      if (2 >= v.len) {
        $panic();
      }
      const _tmp$6 = _tmp$4 + _tmp$5 * v.buf[2];
      if (3 >= v.len) {
        $panic();
      }
      const _tmp$7 = v.buf[3];
      if (3 >= v.len) {
        $panic();
      }
      const n2 = _tmp$6 + _tmp$7 * v.buf[3];
      if (n2 < 1e-20) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ004", 0, `quaternion norm is zero on <${node.tag}>`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "quat")));
      } else {
        const diff = n2 > 1 ? n2 - 1 : 1 - n2;
        if (diff > 0.001) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ004", 1, "authored quaternion is not unit-length (will be normalized by compiler)", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "quat")));
        }
      }
    }
  }
  if (node.tag === "geom") {
    const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "mesh");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const _mn = _Some;
      let _tmp;
      const _p$2 = "";
      if (!(_mn === _p$2)) {
        _tmp = !_M0MPB3Map8containsGsbE(meshes, _mn);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `geom references undefined mesh asset '${_mn}'`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "mesh")));
      }
    }
    const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "material");
    if (_bind$6 === undefined) {
    } else {
      const _Some = _bind$6;
      const _mat = _Some;
      let _tmp;
      const _p$2 = "";
      if (!(_mat === _p$2)) {
        _tmp = !_M0MPB3Map8containsGsbE(materials, _mat);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `geom references undefined material '${_mat}'`, _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "material")));
      }
    }
    const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "mass");
    if (_bind$7 === undefined) {
    } else {
      const _Some = _bind$7;
      const _ms = _Some;
      let mv;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$8 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_ms);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            mv = _ok._0;
          } else {
            const _err = _bind$8;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        mv = 0;
      }
      if (mv < 0) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ005", 0, "geom mass cannot be negative", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "mass")));
      }
    }
    const _bind$8 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "density");
    if (_bind$8 === undefined) {
    } else {
      const _Some = _bind$8;
      const _ds = _Some;
      let dv;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf3xml19parse__double__mjcf(_ds);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            dv = _ok._0;
          } else {
            const _err = _bind$9;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        dv = 1000;
      }
      if (dv < 0) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ005", 0, "geom density cannot be negative", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "density")));
      }
    }
  }
  if (node.tag === "joint") {
    const _bind$5 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "range");
    if (_bind$5 === undefined) {
    } else {
      const _Some = _bind$5;
      const _rs = _Some;
      let v;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$6 = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(_rs);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            v = _ok._0;
          } else {
            const _err = _bind$6;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        v = new _M0TPB5ArrayGdE([], 0);
      }
      if (v.len === 2) {
        let _tmp;
        if (0 >= v.len) {
          $panic();
        }
        const _tmp$2 = v.buf[0];
        if (1 >= v.len) {
          $panic();
        }
        if (_tmp$2 >= v.buf[1]) {
          let _tmp$3;
          if (0 >= v.len) {
            $panic();
          }
          if (v.buf[0] !== 0) {
            _tmp$3 = true;
          } else {
            if (1 >= v.len) {
              $panic();
            }
            _tmp$3 = v.buf[1] !== 0;
          }
          _tmp = _tmp$3;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ008", 0, "joint range lower bound must be strictly less than upper bound", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "range")));
        }
        let _tmp$3;
        if (!autolimits) {
          let _tmp$4;
          if (!_M0MPB3Map8containsGssE(node.attrs, "limited")) {
            let _tmp$5;
            if (0 >= v.len) {
              $panic();
            }
            if (v.buf[0] !== 0) {
              _tmp$5 = true;
            } else {
              if (1 >= v.len) {
                $panic();
              }
              _tmp$5 = v.buf[1] !== 0;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ008", 0, "joint specifies nonzero range while autolimits=\"false\" and limited is omitted", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "range")));
        }
        let _tmp$4;
        if (_M0IPC16option6OptionPB2Eq5equalGsE(_M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(node, "type"), _M0FP315Steve_2dStrange8moonmjcf8validate16check__raw__treeN6constrS5146)) {
          if (0 >= v.len) {
            $panic();
          }
          _tmp$4 = v.buf[0] !== 0;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ008", 0, "ball joint range lower bound must be 0", _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode10attr__span(node, "range")));
        }
      }
    }
  }
  const _bind$5 = node.children;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$6) {
      const ch = _bind$7[_];
      _M0FP315Steve_2dStrange8moonmjcf8validate16check__raw__tree(ch, classes, meshes, materials, names_by_ns, autolimits, diags);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf8validate15validate__model(m) {
  const diags = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE([], 0);
  const _bind = [];
  const tendon_names = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = m.tendons;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const t = _bind$4[_];
      const _p = t.name;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        if (_M0MPB3Map8containsGsbE(tendon_names, t.name)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ009", 0, `duplicate tendon name '${t.name}'`, t.span));
        }
        _M0MPB3Map3setGsbE(tendon_names, t.name, true);
      }
      const _bind$5 = t.terms;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const term = _bind$7[_$2];
          let _tmp$3;
          if (term.kind === "joint") {
            let _tmp$4;
            const _p$3 = term.target_name;
            const _p$4 = "";
            if (!(_p$3 === _p$4)) {
              _tmp$4 = !_M0MPB3Map8containsGsiE(m.joint_by_name, term.target_name);
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `tendon '${t.name}' references undefined joint '${term.target_name}'`, t.span));
          } else {
            let _tmp$4;
            if (term.kind === "site") {
              let _tmp$5;
              const _p$3 = term.target_name;
              const _p$4 = "";
              if (!(_p$3 === _p$4)) {
                _tmp$5 = !_M0MPB3Map8containsGsiE(m.site_by_name, term.target_name);
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `tendon '${t.name}' references undefined site '${term.target_name}'`, t.span));
            } else {
              let _tmp$5;
              if (term.kind === "geom") {
                let _tmp$6;
                const _p$3 = term.target_name;
                const _p$4 = "";
                if (!(_p$3 === _p$4)) {
                  _tmp$6 = !_M0MPB3Map8containsGsiE(m.geom_by_name, term.target_name);
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              if (_tmp$5) {
                _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `tendon '${t.name}' references undefined geom '${term.target_name}'`, t.span));
              }
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = [];
  const actuator_names = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$5, 0, 0), undefined);
  const _bind$6 = m.actuators;
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$7) {
      const act = _bind$8[_];
      const _p = act.name;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        if (_M0MPB3Map8containsGsbE(actuator_names, act.name)) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ009", 0, `duplicate actuator name '${act.name}'`, act.span));
        }
        _M0MPB3Map3setGsbE(actuator_names, act.name, true);
      }
      const _p$3 = act.target_name;
      const _p$4 = "";
      if (!(_p$3 === _p$4)) {
        const _bind$9 = act.target_type;
        switch (_bind$9) {
          case "joint": {
            if (!_M0MPB3Map8containsGsiE(m.joint_by_name, act.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined joint '${act.target_name}'`, act.span));
            }
            break;
          }
          case "tendon": {
            if (!_M0MPB3Map8containsGsbE(tendon_names, act.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined tendon '${act.target_name}'`, act.span));
            }
            break;
          }
          case "site": {
            if (!_M0MPB3Map8containsGsiE(m.site_by_name, act.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined site '${act.target_name}'`, act.span));
            }
            break;
          }
          case "body": {
            if (!_M0MPB3Map8containsGsiE(m.body_by_name, act.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined body '${act.target_name}'`, act.span));
            }
            break;
          }
        }
      }
      const _bind$9 = _M0MPB3Map3getGssE(act.extra_attrs, "cranksite");
      if (_bind$9 === undefined) {
      } else {
        const _Some = _bind$9;
        const _cs = _Some;
        let _tmp$3;
        const _p$5 = "";
        if (!(_cs === _p$5)) {
          _tmp$3 = !_M0MPB3Map8containsGsiE(m.site_by_name, _cs);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined cranksite '${_cs}'`, act.span));
        }
      }
      const _bind$10 = _M0MPB3Map3getGssE(act.extra_attrs, "slidersite");
      if (_bind$10 === undefined) {
      } else {
        const _Some = _bind$10;
        const _ss = _Some;
        let _tmp$3;
        const _p$5 = "";
        if (!(_ss === _p$5)) {
          _tmp$3 = !_M0MPB3Map8containsGsiE(m.site_by_name, _ss);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `actuator '${act.name}' references undefined slidersite '${_ss}'`, act.span));
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = m.sensors;
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$10) {
      const sens = _bind$11[_];
      const _p = sens.target_name;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        const _bind$12 = sens.target_attr;
        switch (_bind$12) {
          case "joint": {
            if (!_M0MPB3Map8containsGsiE(m.joint_by_name, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined joint '${sens.target_name}'`, sens.span));
            }
            break;
          }
          case "site": {
            if (!_M0MPB3Map8containsGsiE(m.site_by_name, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined site '${sens.target_name}'`, sens.span));
            }
            break;
          }
          case "geom": {
            if (!_M0MPB3Map8containsGsiE(m.geom_by_name, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined geom '${sens.target_name}'`, sens.span));
            }
            break;
          }
          case "body": {
            if (!_M0MPB3Map8containsGsiE(m.body_by_name, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined body '${sens.target_name}'`, sens.span));
            }
            break;
          }
          case "tendon": {
            if (!_M0MPB3Map8containsGsbE(tendon_names, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined tendon '${sens.target_name}'`, sens.span));
            }
            break;
          }
          case "actuator": {
            if (!_M0MPB3Map8containsGsbE(actuator_names, sens.target_name)) {
              _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ010", 0, `sensor '${sens.name}' references undefined actuator '${sens.target_name}'`, sens.span));
            }
            break;
          }
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$4 = 1;
  while (true) {
    const i = _tmp$4;
    if (i < m.bodies.len) {
      const _bind$12 = m.bodies;
      if (i < 0 || i >= _bind$12.len) {
        $panic();
      }
      const b = _bind$12.buf[i];
      let _tmp$5;
      if (b.mass < 0) {
        _tmp$5 = true;
      } else {
        let _tmp$6;
        const _p = b.mass;
        if (_p !== _p) {
          _tmp$6 = true;
        } else {
          const _p$2 = b.mass;
          _tmp$6 = _p$2 > _M0FPB18double__max__value || _p$2 < _M0FPB18double__min__value;
        }
        _tmp$5 = _tmp$6;
      }
      if (_tmp$5) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ005", 0, `body '${b.name}' has invalid mass`, b.span));
      }
      if (b.mass > 0) {
        if (!_M0MP315Steve_2dStrange8moonmjcf6math3d4Vec310is__finite(b.inertia) || (b.inertia.x <= 0 || (b.inertia.y <= 0 || b.inertia.z <= 0))) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ006", 0, `body '${b.name}' has non-positive principal inertia`, b.span));
        } else {
          if (!_M0FP315Steve_2dStrange8moonmjcf7inertia39satisfies__triangle__inequality_2einner(b.inertia, 1e-12)) {
            _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ006", 0, `body '${b.name}' principal inertia violates rigid-body triangle inequality (I_a + I_b >= I_c)`, b.span));
          }
        }
      } else {
        if (b.dof_num > 0) {
          _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ012", 1, `movable body '${b.name}' has zero mass/inertia (may be singular in dynamics)`, b.span));
        }
      }
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$12 = m.joints;
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$13) {
      const j = _bind$14[_];
      if (j.limited && j.range_min >= j.range_max) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ008", 0, `limited joint '${j.name}' has invalid range (min >= max)`, j.span));
      }
      if (_M0IP315Steve_2dStrange8moonmjcf5model9JointTypePB2Eq5equal(j.joint_type, 1) && (j.limited && j.range_min !== 0)) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ008", 0, `limited ball joint '${j.name}' must have range_min == 0`, j.span));
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$15 = m.keyframes;
  const _bind$16 = _bind$15.len;
  const _bind$17 = _bind$15.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$16) {
      const k = _bind$17[_];
      if (k.qpos.len > 0 && k.qpos.len !== m.nq) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ011", 0, `keyframe '${k.name}' qpos length (${_M0MPC13int3Int18to__string_2einner(k.qpos.len, 10)}) does not match model nq (${_M0MPC13int3Int18to__string_2einner(m.nq, 10)})`, k.span));
      }
      if (k.qvel.len > 0 && k.qvel.len !== m.nv) {
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ011", 0, `keyframe '${k.name}' qvel length (${_M0MPC13int3Int18to__string_2einner(k.qvel.len, 10)}) does not match model nv (${_M0MPC13int3Int18to__string_2einner(m.nv, 10)})`, k.span));
      }
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
}
function _M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einner(input, file, includes) {
  const diags = new _M0TPB5ArrayGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE([], 0);
  let raw;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3ast18parse__raw_2einner(input, file, includes);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        raw = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    switch (_try_err.$tag) {
      case 5: {
        const _InvalidRoot = _try_err;
        const _msg = _InvalidRoot._0;
        const _sp = _InvalidRoot._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ000", 0, _msg, _sp));
        return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
      }
      case 4: {
        const _IncludeNotFound = _try_err;
        const _msg$2 = _IncludeNotFound._0;
        const _sp$2 = _IncludeNotFound._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ013", 0, _msg$2, _sp$2));
        return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
      }
      case 3: {
        const _IncludeCycle = _try_err;
        const _msg$3 = _IncludeCycle._0;
        const _sp$3 = _IncludeCycle._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ013", 0, _msg$3, _sp$3));
        return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
      }
      default: {
        const _XmlFailure = _try_err;
        const _msg$4 = _XmlFailure._0;
        const _sp$4 = _XmlFailure._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ000", 0, _msg$4, _sp$4));
        return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
      }
    }
  }
  const classes = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einnerN7_2abindS5264, 0, 1), undefined);
  _M0FP315Steve_2dStrange8moonmjcf8validate25collect__defined__classes(raw.defaults, classes, diags);
  const _bind = [];
  const meshes = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const materials = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const _bind$3 = raw.assets;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const a = _bind$5[_];
      if (a.tag === "mesh") {
        _L$2: {
          _L$3: {
            const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(a, "name");
            if (_bind$6 === undefined) {
              break _L$3;
            } else {
              const _Some = _bind$6;
              const _nm = _Some;
              const _p = "";
              if (!(_nm === _p)) {
                _M0MPB3Map3setGsbE(meshes, _nm, true);
              } else {
                break _L$3;
              }
            }
            break _L$2;
          }
          const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(a, "file");
          if (_bind$6 === undefined) {
          } else {
            const _Some = _bind$6;
            const _f = _Some;
            const _p = "";
            if (!(_f === _p)) {
              _M0MPB3Map3setGsbE(meshes, _f, true);
            }
          }
        }
      } else {
        if (a.tag === "material") {
          const _bind$6 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(a, "name");
          if (_bind$6 === undefined) {
          } else {
            const _Some = _bind$6;
            const _nm = _Some;
            const _p = "";
            if (!(_nm === _p)) {
              _M0MPB3Map3setGsbE(materials, _nm, true);
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = raw.compiler;
  let autolimits;
  if (_bind$6 === undefined) {
    autolimits = true;
  } else {
    const _Some = _bind$6;
    const _c = _Some;
    const _bind$7 = _M0MP315Steve_2dStrange8moonmjcf3ast7RawNode3get(_c, "autolimits");
    if (_bind$7 === undefined) {
      autolimits = true;
    } else {
      const _Some$2 = _bind$7;
      const _x = _Some$2;
      switch (_x) {
        case "false": {
          autolimits = false;
          break;
        }
        case "0": {
          autolimits = false;
          break;
        }
        default: {
          autolimits = true;
        }
      }
    }
  }
  const _bind$7 = [];
  const names_by_ns = _M0MPB3Map3MapGsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEE(new _M0TPB9ArrayViewGUsRPB3MapGsRP315Steve_2dStrange8moonmjcf3xml10SourceSpanEEE(_bind$7, 0, 0), undefined);
  const _bind$8 = raw.worldbody;
  if (_bind$8 === undefined) {
  } else {
    const _Some = _bind$8;
    const _wb = _Some;
    _M0FP315Steve_2dStrange8moonmjcf8validate16check__raw__tree(_wb, classes, meshes, materials, names_by_ns, autolimits, diags);
  }
  let compiled;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind$9 = _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__raw(raw);
      let _tmp$2;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$2 = _ok._0;
      } else {
        const _err = _bind$9;
        _try_err$2 = _err._0;
        break _L$3;
      }
      compiled = new _M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE2Ok(_tmp$2);
      break _L$2;
    }
    compiled = new _M0DTPB6ResultGRP315Steve_2dStrange8moonmjcf5model7MjModelRP315Steve_2dStrange8moonmjcf8compiler12CompileErrorE3Err(_try_err$2);
  }
  if (compiled.$tag === 0) {
    const _Err = compiled;
    const _x = _Err._0;
    switch (_x.$tag) {
      case 9: {
        const _InvalidConfig = _x;
        const _msg = _InvalidConfig._0;
        const _sp = _InvalidConfig._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ001", 0, _msg, _sp));
        break;
      }
      case 8: {
        const _InvalidAttribute = _x;
        const _msg$2 = _InvalidAttribute._0;
        const _sp$2 = _InvalidAttribute._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ003", 0, _msg$2, _sp$2));
        break;
      }
      case 7: {
        const _InvalidTopology = _x;
        const _msg$3 = _InvalidTopology._0;
        const _sp$3 = _InvalidTopology._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ007", 0, _msg$3, _sp$3));
        break;
      }
      default: {
        const _AstFailure = _x;
        const _msg$4 = _AstFailure._0;
        const _sp$4 = _AstFailure._1;
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, new _M0TP315Steve_2dStrange8moonmjcf8validate10Diagnostic("MJ000", 0, _msg$4, _sp$4));
      }
    }
  } else {
    const _Ok = compiled;
    const _m = _Ok._0;
    const model_rep = _M0FP315Steve_2dStrange8moonmjcf8validate15validate__model(_m);
    const _bind$9 = model_rep.diagnostics;
    const _bind$10 = _bind$9.len;
    const _bind$11 = _bind$9.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$10) {
        const d = _bind$11[_];
        _M0MPC15array5Array4pushGRP315Steve_2dStrange8moonmjcf8validate10DiagnosticE(diags, d);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0TP315Steve_2dStrange8moonmjcf8validate16ValidationReport(diags);
}
function _M0FP315Steve_2dStrange8moonmjcf8validate9lint__xml(input, file$46$opt, includes$46$opt) {
  let file;
  if (file$46$opt === undefined) {
    file = "<memory>";
  } else {
    const _Some = file$46$opt;
    file = _Some;
  }
  let includes;
  if (includes$46$opt === undefined) {
    const _bind = [];
    includes = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
  } else {
    const _Some = includes$46$opt;
    includes = _Some;
  }
  return _M0FP315Steve_2dStrange8moonmjcf8validate17lint__xml_2einner(input, file, includes);
}
function _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(x) {
  const clean = (x < 0 ? -x : x) < 1e-15 ? 0 : x;
  return String(clean);
}
function _M0FP315Steve_2dStrange8moonmjcf3web6j__str(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      switch (c) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(v) {
  return `[${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(v.x)},${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(v.y)},${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(v.z)}]`;
}
function _M0FP315Steve_2dStrange8moonmjcf3web7j__quat(q) {
  return `[${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(q.w)},${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(q.x)},${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(q.y)},${_M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(q.z)}]`;
}
function _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(a) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < a.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      if (i < 0 || i >= a.len) {
        $panic();
      }
      const _p = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(a.buf[i]);
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf3web10jtype__str(t) {
  switch (t) {
    case 0: {
      return "free";
    }
    case 1: {
      return "ball";
    }
    case 2: {
      return "slide";
    }
    default: {
      return "hinge";
    }
  }
}
function _M0FP315Steve_2dStrange8moonmjcf3web10lint__json(xml_src) {
  const rep = _M0FP315Steve_2dStrange8moonmjcf8validate9lint__xml(xml_src, _M0FP315Steve_2dStrange8moonmjcf3web10lint__jsonN6constrS5368, undefined);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"valid\":";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = _M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport9is__valid(rep) ? "true" : "false";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = ",\"errors\":";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(_M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport12error__count(rep), 10);
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = ",\"warnings\":";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(_M0MP315Steve_2dStrange8moonmjcf8validate16ValidationReport14warning__count(rep), 10);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = ",\"diagnostics\":[";
  buf.val = `${buf.val}${_p$7}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < rep.diagnostics.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = rep.diagnostics;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const d = _bind.buf[i];
      const _p$8 = "{\"code\":";
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(d.code);
      buf.val = `${buf.val}${_p$9}`;
      const _p$10 = ",\"severity\":";
      buf.val = `${buf.val}${_p$10}`;
      const _p$11 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0IP315Steve_2dStrange8moonmjcf8validate8SeverityPB2Eq5equal(d.severity, 0) ? "error" : "warning");
      buf.val = `${buf.val}${_p$11}`;
      const _p$12 = ",\"line\":";
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(d.span.line, 10);
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = ",\"col\":";
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(d.span.col, 10);
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = ",\"message\":";
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(d.message);
      buf.val = `${buf.val}${_p$17}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = "]}";
  buf.val = `${buf.val}${_p$8}`;
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf3web14canonical__xml(xml_src) {
  let m;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__xml(xml_src, _M0FP315Steve_2dStrange8moonmjcf3web14canonical__xmlN6constrS5376, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        m = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    switch (_try_err.$tag) {
      case 9: {
        const _InvalidConfig = _try_err;
        const _msg = _InvalidConfig._0;
        const _sp = _InvalidConfig._1;
        return `ERROR: ${_msg} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp)}`;
      }
      case 8: {
        const _InvalidAttribute = _try_err;
        const _msg$2 = _InvalidAttribute._0;
        const _sp$2 = _InvalidAttribute._1;
        return `ERROR: ${_msg$2} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$2)}`;
      }
      case 7: {
        const _InvalidTopology = _try_err;
        const _msg$3 = _InvalidTopology._0;
        const _sp$3 = _InvalidTopology._1;
        return `ERROR: ${_msg$3} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$3)}`;
      }
      default: {
        const _AstFailure = _try_err;
        const _msg$4 = _AstFailure._0;
        const _sp$4 = _AstFailure._1;
        return `ERROR: ${_msg$4} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$4)}`;
      }
    }
  }
  return _M0FP315Steve_2dStrange8moonmjcf9serialize18to__canonical__xml(m);
}
function _M0FP315Steve_2dStrange8moonmjcf3web13inspect__json(xml_src, qpos_str, qvel_str) {
  const lint = _M0FP315Steve_2dStrange8moonmjcf3web10lint__json(xml_src);
  let m;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__xml(xml_src, _M0FP315Steve_2dStrange8moonmjcf3web13inspect__jsonN6constrS5393, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        m = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    switch (_try_err.$tag) {
      case 9: {
        const _InvalidConfig = _try_err;
        const _msg = _InvalidConfig._0;
        const _sp = _InvalidConfig._1;
        return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(`${_msg} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp)}`)},\"lint\":${lint}}`;
      }
      case 8: {
        const _InvalidAttribute = _try_err;
        const _msg$2 = _InvalidAttribute._0;
        const _sp$2 = _InvalidAttribute._1;
        return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(`${_msg$2} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$2)}`)},\"lint\":${lint}}`;
      }
      case 7: {
        const _InvalidTopology = _try_err;
        const _msg$3 = _InvalidTopology._0;
        const _sp$3 = _InvalidTopology._1;
        return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(`${_msg$3} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$3)}`)},\"lint\":${lint}}`;
      }
      default: {
        const _AstFailure = _try_err;
        const _msg$4 = _AstFailure._0;
        const _sp$4 = _AstFailure._1;
        return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(`${_msg$4} @ ${_M0MP315Steve_2dStrange8moonmjcf3xml10SourceSpan6format(_sp$4)}`)},\"lint\":${lint}}`;
      }
    }
  }
  let qpos;
  if (qpos_str === "" || qpos_str === "default") {
    qpos = _M0MPC15array5Array4copyGdE(m.qpos0);
  } else {
    let parsed;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(qpos_str);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          parsed = _ok._0;
        } else {
          const _err = _bind;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      parsed = _M0MPC15array5Array4copyGdE(m.qpos0);
    }
    qpos = parsed.len === m.nq ? parsed : _M0MPC15array5Array4copyGdE(m.qpos0);
  }
  let qvel;
  if (qvel_str === "" || qvel_str === "zero") {
    qvel = _M0MPC15array5Array4makeGdE(m.nv, 0);
  } else {
    let parsed;
    let _try_err$2;
    _L$2: {
      _L$3: {
        const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(qvel_str);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          parsed = _ok._0;
        } else {
          const _err = _bind;
          _try_err$2 = _err._0;
          break _L$3;
        }
        break _L$2;
      }
      parsed = _M0MPC15array5Array4makeGdE(m.nv, 0);
    }
    qvel = parsed.len === m.nv ? parsed : _M0MPC15array5Array4makeGdE(m.nv, 0);
  }
  let d;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, qpos);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        d = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP15Error10to__string(_try_err$2))},\"lint\":${lint}}`;
  }
  let mm;
  let _try_err$3;
  _L$3: {
    _L$4: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics12mass__matrix(m, d);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        mm = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$4;
      }
      break _L$3;
    }
    return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP15Error10to__string(_try_err$3))},\"lint\":${lint}}`;
  }
  let bias;
  let _try_err$4;
  _L$4: {
    _L$5: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics10rnea__bias(m, d, qvel);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        bias = _ok._0;
      } else {
        const _err = _bind;
        _try_err$4 = _err._0;
        break _L$5;
      }
      break _L$4;
    }
    return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP15Error10to__string(_try_err$4))},\"lint\":${lint}}`;
  }
  let grav;
  let _try_err$5;
  _L$5: {
    _L$6: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics15gravity__forces(m, d);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        grav = _ok._0;
      } else {
        const _err = _bind;
        _try_err$5 = _err._0;
        break _L$6;
      }
      break _L$5;
    }
    grav = _M0MPC15array5Array4makeGdE(m.nv, 0);
  }
  const last_b = m.bodies.len > 1 ? m.bodies.len - 1 | 0 : 0;
  let jac;
  if (m.sites.len > 0) {
    let _try_err$6;
    _L$6: {
      _L$7: {
        const _bind = _M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__site(m, d, m.sites.len - 1 | 0);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          jac = _ok._0;
        } else {
          const _err = _bind;
          _try_err$6 = _err._0;
          break _L$7;
        }
        break _L$6;
      }
      jac = new _M0TP315Steve_2dStrange8moonmjcf10kinematics8Jacobian(m.nv, new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGdE([], 0));
    }
  } else {
    let _try_err$6;
    _L$6: {
      _L$7: {
        const _bind = _M0FP315Steve_2dStrange8moonmjcf10kinematics9jac__body(m, d, last_b);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          jac = _ok._0;
        } else {
          const _err = _bind;
          _try_err$6 = _err._0;
          break _L$7;
        }
        break _L$6;
      }
      jac = new _M0TP315Steve_2dStrange8moonmjcf10kinematics8Jacobian(m.nv, new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGdE([], 0));
    }
  }
  let jac_target;
  if (m.sites.len > 0) {
    const _bind = m.sites;
    const _bind$2 = m.sites.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    jac_target = `site:${_bind.buf[_bind$2].name}`;
  } else {
    const _bind = m.bodies;
    if (last_b < 0 || last_b >= _bind.len) {
      $panic();
    }
    jac_target = `body:${_bind.buf[last_b].name}`;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true,\"model\":";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(m.name);
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = ",\"nbody\":";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(m.bodies.len, 10);
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = ",\"njnt\":";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(m.joints.len, 10);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = ",\"nq\":";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = _M0MPC13int3Int18to__string_2einner(m.nq, 10);
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = ",\"nv\":";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = _M0MPC13int3Int18to__string_2einner(m.nv, 10);
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = ",\"ngeom\":";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = _M0MPC13int3Int18to__string_2einner(m.geoms.len, 10);
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = ",\"nsite\":";
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = _M0MPC13int3Int18to__string_2einner(m.sites.len, 10);
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = ",\"total_mass\":";
  buf.val = `${buf.val}${_p$15}`;
  const _p$16 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(_M0MP315Steve_2dStrange8moonmjcf5model7MjModel11total__mass(m));
  buf.val = `${buf.val}${_p$16}`;
  const _p$17 = ",\"qpos0\":";
  buf.val = `${buf.val}${_p$17}`;
  const _p$18 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(m.qpos0);
  buf.val = `${buf.val}${_p$18}`;
  const _p$19 = ",\"qpos\":";
  buf.val = `${buf.val}${_p$19}`;
  const _p$20 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(qpos);
  buf.val = `${buf.val}${_p$20}`;
  const _p$21 = ",\"lint\":";
  buf.val = `${buf.val}${_p$21}`;
  buf.val = `${buf.val}${lint}`;
  const _p$22 = ",\"bodies\":[";
  buf.val = `${buf.val}${_p$22}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < m.bodies.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = m.bodies;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const b = _bind.buf[i];
      const _p$23 = "{\"id\":";
      buf.val = `${buf.val}${_p$23}`;
      const _p$24 = _M0MPC13int3Int18to__string_2einner(b.id, 10);
      buf.val = `${buf.val}${_p$24}`;
      const _p$25 = ",\"name\":";
      buf.val = `${buf.val}${_p$25}`;
      const _p$26 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(b.name);
      buf.val = `${buf.val}${_p$26}`;
      const _p$27 = ",\"parent_id\":";
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = _M0MPC13int3Int18to__string_2einner(b.parent_id, 10);
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = ",\"mass\":";
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(b.mass);
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = ",\"xpos\":";
      buf.val = `${buf.val}${_p$31}`;
      const _bind$2 = d.xpos;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$32 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = ",\"xquat\":";
      buf.val = `${buf.val}${_p$33}`;
      const _bind$3 = d.xquat;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const _p$34 = _M0FP315Steve_2dStrange8moonmjcf3web7j__quat(_bind$3.buf[i]);
      buf.val = `${buf.val}${_p$34}`;
      const _p$35 = ",\"xipos\":";
      buf.val = `${buf.val}${_p$35}`;
      const _bind$4 = d.xipos;
      if (i < 0 || i >= _bind$4.len) {
        $panic();
      }
      const _p$36 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$4.buf[i]);
      buf.val = `${buf.val}${_p$36}`;
      const _p$37 = ",\"subtree_com\":";
      buf.val = `${buf.val}${_p$37}`;
      const _bind$5 = d.subtree_com;
      if (i < 0 || i >= _bind$5.len) {
        $panic();
      }
      const _p$38 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$5.buf[i]);
      buf.val = `${buf.val}${_p$38}`;
      const _p$39 = ",\"inertia\":";
      buf.val = `${buf.val}${_p$39}`;
      const _p$40 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(b.inertia);
      buf.val = `${buf.val}${_p$40}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$23 = "],\"joints\":[";
  buf.val = `${buf.val}${_p$23}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < m.joints.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = m.joints;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const j = _bind.buf[i];
      const _p$24 = "{\"id\":";
      buf.val = `${buf.val}${_p$24}`;
      const _p$25 = _M0MPC13int3Int18to__string_2einner(j.id, 10);
      buf.val = `${buf.val}${_p$25}`;
      const _p$26 = ",\"name\":";
      buf.val = `${buf.val}${_p$26}`;
      const _p$27 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(j.name);
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = ",\"type\":";
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP315Steve_2dStrange8moonmjcf3web10jtype__str(j.joint_type));
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = ",\"body_id\":";
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(j.body_id, 10);
      buf.val = `${buf.val}${_p$31}`;
      const _p$32 = ",\"qpos_adr\":";
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = _M0MPC13int3Int18to__string_2einner(j.qpos_adr, 10);
      buf.val = `${buf.val}${_p$33}`;
      const _p$34 = ",\"dof_adr\":";
      buf.val = `${buf.val}${_p$34}`;
      const _p$35 = _M0MPC13int3Int18to__string_2einner(j.dof_adr, 10);
      buf.val = `${buf.val}${_p$35}`;
      const _p$36 = ",\"limited\":";
      buf.val = `${buf.val}${_p$36}`;
      const _p$37 = j.limited ? "true" : "false";
      buf.val = `${buf.val}${_p$37}`;
      const _p$38 = ",\"range_min\":";
      buf.val = `${buf.val}${_p$38}`;
      const _p$39 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(j.range_min);
      buf.val = `${buf.val}${_p$39}`;
      const _p$40 = ",\"range_max\":";
      buf.val = `${buf.val}${_p$40}`;
      const _p$41 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(j.range_max);
      buf.val = `${buf.val}${_p$41}`;
      const _p$42 = ",\"xanchor\":";
      buf.val = `${buf.val}${_p$42}`;
      const _bind$2 = d.xanchor;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$43 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$43}`;
      const _p$44 = ",\"xaxis\":";
      buf.val = `${buf.val}${_p$44}`;
      const _bind$3 = d.xaxis;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const _p$45 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$3.buf[i]);
      buf.val = `${buf.val}${_p$45}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$24 = "],\"geoms\":[";
  buf.val = `${buf.val}${_p$24}`;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < m.geoms.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = m.geoms;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const g = _bind.buf[i];
      const _p$25 = "{\"id\":";
      buf.val = `${buf.val}${_p$25}`;
      const _p$26 = _M0MPC13int3Int18to__string_2einner(g.id, 10);
      buf.val = `${buf.val}${_p$26}`;
      const _p$27 = ",\"name\":";
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(g.name);
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = ",\"body_id\":";
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = _M0MPC13int3Int18to__string_2einner(g.body_id, 10);
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = ",\"kind\":";
      buf.val = `${buf.val}${_p$31}`;
      const _p$32 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind7as__str(g.kind));
      buf.val = `${buf.val}${_p$32}`;
      const _p$33 = ",\"xpos\":";
      buf.val = `${buf.val}${_p$33}`;
      const _bind$2 = d.geom_xpos;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$34 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$34}`;
      const _p$35 = ",\"size\":";
      buf.val = `${buf.val}${_p$35}`;
      const _p$36 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(g.size);
      buf.val = `${buf.val}${_p$36}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$25 = "],\"sites\":[";
  buf.val = `${buf.val}${_p$25}`;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < m.sites.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = m.sites;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const s = _bind.buf[i];
      const _p$26 = "{\"id\":";
      buf.val = `${buf.val}${_p$26}`;
      const _p$27 = _M0MPC13int3Int18to__string_2einner(s.id, 10);
      buf.val = `${buf.val}${_p$27}`;
      const _p$28 = ",\"name\":";
      buf.val = `${buf.val}${_p$28}`;
      const _p$29 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(s.name);
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = ",\"body_id\":";
      buf.val = `${buf.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(s.body_id, 10);
      buf.val = `${buf.val}${_p$31}`;
      const _p$32 = ",\"xpos\":";
      buf.val = `${buf.val}${_p$32}`;
      const _bind$2 = d.site_xpos;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$33 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$33}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$26 = "],\"jac_target\":";
  buf.val = `${buf.val}${_p$26}`;
  const _p$27 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(jac_target);
  buf.val = `${buf.val}${_p$27}`;
  const _p$28 = ",\"jacp\":";
  buf.val = `${buf.val}${_p$28}`;
  const _p$29 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(jac.jacp);
  buf.val = `${buf.val}${_p$29}`;
  const _p$30 = ",\"jacr\":";
  buf.val = `${buf.val}${_p$30}`;
  const _p$31 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(jac.jacr);
  buf.val = `${buf.val}${_p$31}`;
  const _p$32 = ",\"qM\":";
  buf.val = `${buf.val}${_p$32}`;
  const _p$33 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(mm.data);
  buf.val = `${buf.val}${_p$33}`;
  const _p$34 = ",\"qfrc_bias\":";
  buf.val = `${buf.val}${_p$34}`;
  const _p$35 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(bias);
  buf.val = `${buf.val}${_p$35}`;
  const _p$36 = ",\"gravity_forces\":";
  buf.val = `${buf.val}${_p$36}`;
  const _p$37 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(grav);
  buf.val = `${buf.val}${_p$37}`;
  let ke;
  let _try_err$6;
  _L$6: {
    _L$7: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics15kinetic__energy(m, d, qvel);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        ke = _ok._0;
      } else {
        const _err = _bind;
        _try_err$6 = _err._0;
        break _L$7;
      }
      break _L$6;
    }
    ke = 0;
  }
  const pe = _M0FP315Steve_2dStrange8moonmjcf8dynamics17potential__energy(m, d);
  const _p$38 = ",\"kinetic_energy\":";
  buf.val = `${buf.val}${_p$38}`;
  const _p$39 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(ke);
  buf.val = `${buf.val}${_p$39}`;
  const _p$40 = ",\"potential_energy\":";
  buf.val = `${buf.val}${_p$40}`;
  const _p$41 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(pe);
  buf.val = `${buf.val}${_p$41}`;
  const _p$42 = ",\"canonical_xml\":";
  buf.val = `${buf.val}${_p$42}`;
  const _p$43 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP315Steve_2dStrange8moonmjcf9serialize18to__canonical__xml(m));
  buf.val = `${buf.val}${_p$43}`;
  const _p$44 = "}";
  buf.val = `${buf.val}${_p$44}`;
  return buf.val;
}
function _M0FP315Steve_2dStrange8moonmjcf3web15step__rk4__json(xml_src, qpos_str, qvel_str, dt, n_steps) {
  let m;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8compiler12compile__xml(xml_src, _M0FP315Steve_2dStrange8moonmjcf3web15step__rk4__jsonN6constrS5472, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        m = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "{\"ok\":false,\"error\":\"compile failed\"}";
  }
  let qpos;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(qpos_str);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        qpos = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    qpos = _M0MPC15array5Array4copyGdE(m.qpos0);
  }
  if (qpos.len !== m.nq) {
    qpos = _M0MPC15array5Array4copyGdE(m.qpos0);
  }
  let qvel;
  let _try_err$3;
  _L$3: {
    _L$4: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf3xml14parse__doubles(qvel_str);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        qvel = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$4;
      }
      break _L$3;
    }
    qvel = _M0MPC15array5Array4makeGdE(m.nv, 0);
  }
  if (qvel.len !== m.nv) {
    qvel = _M0MPC15array5Array4makeGdE(m.nv, 0);
  }
  const steps = n_steps < 1 ? 1 : n_steps > 20 ? 20 : n_steps;
  let _tmp = 0;
  while (true) {
    const _s = _tmp;
    if (_s < steps) {
      let _bind;
      let _try_err$4;
      _L$4: {
        _L$5: {
          const _bind$2 = _M0FP315Steve_2dStrange8moonmjcf8dynamics9step__rk4(m, qpos, qvel, dt, undefined);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _bind = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err$4 = _err._0;
            break _L$5;
          }
          break _L$4;
        }
        return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP15Error10to__string(_try_err$4))}}`;
      }
      const _nq = _bind._0;
      const _nv = _bind._1;
      qpos = _nq;
      qvel = _nv;
      _tmp = _s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let d;
  let _try_err$4;
  _L$4: {
    _L$5: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf10kinematics19forward__kinematics(m, qpos);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        d = _ok._0;
      } else {
        const _err = _bind;
        _try_err$4 = _err._0;
        break _L$5;
      }
      break _L$4;
    }
    return `{\"ok\":false,\"error\":${_M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0FP15Error10to__string(_try_err$4))}}`;
  }
  let ke;
  let _try_err$5;
  _L$5: {
    _L$6: {
      const _bind = _M0FP315Steve_2dStrange8moonmjcf8dynamics15kinetic__energy(m, d, qvel);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        ke = _ok._0;
      } else {
        const _err = _bind;
        _try_err$5 = _err._0;
        break _L$6;
      }
      break _L$5;
    }
    ke = 0;
  }
  const pe = _M0FP315Steve_2dStrange8moonmjcf8dynamics17potential__energy(m, d);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true,\"qpos\":";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(qpos);
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = ",\"qvel\":";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = _M0FP315Steve_2dStrange8moonmjcf3web6j__arr(qvel);
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = ",\"kinetic_energy\":";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(ke);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = ",\"potential_energy\":";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = _M0FP315Steve_2dStrange8moonmjcf3web6fmt__f(pe);
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = ",\"bodies\":[";
  buf.val = `${buf.val}${_p$9}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < m.bodies.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = m.bodies;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const b = _bind.buf[i];
      const _p$10 = "{\"id\":";
      buf.val = `${buf.val}${_p$10}`;
      const _p$11 = _M0MPC13int3Int18to__string_2einner(b.id, 10);
      buf.val = `${buf.val}${_p$11}`;
      const _p$12 = ",\"name\":";
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(b.name);
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = ",\"parent_id\":";
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(b.parent_id, 10);
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = ",\"xpos\":";
      buf.val = `${buf.val}${_p$16}`;
      const _bind$2 = d.xpos;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$17 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = ",\"subtree_com\":";
      buf.val = `${buf.val}${_p$18}`;
      const _bind$3 = d.subtree_com;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const _p$19 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$3.buf[i]);
      buf.val = `${buf.val}${_p$19}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = "],\"geoms\":[";
  buf.val = `${buf.val}${_p$10}`;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < m.geoms.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p$11 = "{\"kind\":";
      buf.val = `${buf.val}${_p$11}`;
      const _bind = m.geoms;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p$12 = _M0FP315Steve_2dStrange8moonmjcf3web6j__str(_M0MP315Steve_2dStrange8moonmjcf7inertia13PrimitiveKind7as__str(_bind.buf[i].kind));
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = ",\"xpos\":";
      buf.val = `${buf.val}${_p$13}`;
      const _bind$2 = d.geom_xpos;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$14 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind$2.buf[i]);
      buf.val = `${buf.val}${_p$14}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "],\"sites\":[";
  buf.val = `${buf.val}${_p$11}`;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < m.sites.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p$12 = "{\"xpos\":";
      buf.val = `${buf.val}${_p$12}`;
      const _bind = d.site_xpos;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p$13 = _M0FP315Steve_2dStrange8moonmjcf3web7j__vec3(_bind.buf[i]);
      buf.val = `${buf.val}${_p$13}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = "]}";
  buf.val = `${buf.val}${_p$12}`;
  return buf.val;
}
export { _M0FP315Steve_2dStrange8moonmjcf3web10lint__json as lint_json, _M0FP315Steve_2dStrange8moonmjcf3web14canonical__xml as canonical_xml, _M0FP315Steve_2dStrange8moonmjcf3web13inspect__json as inspect_json, _M0FP315Steve_2dStrange8moonmjcf3web15step__rk4__json as step_rk4_json }
