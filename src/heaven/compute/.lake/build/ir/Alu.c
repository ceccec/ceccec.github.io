// Lean compiler output
// Module: Alu
// Imports: public import Init public meta import Init public import Sparkle
#include <lean/lean.h>
#if defined(__clang__)
#pragma clang diagnostic ignored "-Wunused-parameter"
#pragma clang diagnostic ignored "-Wunused-label"
#elif defined(__GNUC__) && !defined(__CLANG__)
#pragma GCC diagnostic ignored "-Wunused-parameter"
#pragma GCC diagnostic ignored "-Wunused-label"
#pragma GCC diagnostic ignored "-Wunused-but-set-variable"
#endif
#ifdef __cplusplus
extern "C" {
#endif
lean_object* l_BitVec_ofNat(lean_object*, lean_object*);
lean_object* lean_nat_to_int(lean_object*);
lean_object* l_BitVec_repr(lean_object*, lean_object*);
lean_object* lean_string_length(lean_object*);
lean_object* l_BitVec_add(lean_object*, lean_object*, lean_object*);
uint8_t lean_nat_dec_eq(lean_object*, lean_object*);
lean_object* lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0(lean_object*, lean_object*, lean_object*, lean_object*);
lean_object* l_BitVec_extractLsb_x27___redArg(lean_object*, lean_object*, lean_object*);
lean_object* lean_int_mul(lean_object*, lean_object*);
lean_object* l_Int_pow(lean_object*, lean_object*);
lean_object* lean_int_ediv(lean_object*, lean_object*);
lean_object* l_BitVec_sshiftRight(lean_object*, lean_object*, lean_object*);
lean_object* lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0(lean_object*, lean_object*, lean_object*);
lean_object* lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed(lean_object*, lean_object*);
lean_object* l_Nat_decEq___boxed(lean_object*, lean_object*);
lean_object* lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(lean_object*, lean_object*);
lean_object* l_BitVec_neg(lean_object*, lean_object*);
lean_object* l_BitVec_signExtend(lean_object*, lean_object*, lean_object*);
lean_object* l_BitVec_sub(lean_object*, lean_object*, lean_object*);
lean_object* l_BitVec_mul(lean_object*, lean_object*, lean_object*);
lean_object* l_BitVec_append___redArg(lean_object*, lean_object*, lean_object*);
lean_object* lp_sparkle_Sparkle_Core_Signal_Signal_register___redArg___lam__0(lean_object*, lean_object*, lean_object*);
lean_object* lp_sparkle___private_Sparkle_Core_Signal_0__Sparkle_Core_Signal_Signal_loopImpl___redArg(lean_object*, lean_object*, lean_object*);
lean_object* l_Repr_addAppParen(lean_object*, lean_object*);
uint8_t lean_nat_dec_le(lean_object*, lean_object*);
uint8_t lean_nat_dec_le(lean_object*, lean_object*);
static lean_once_cell_t lp_alu_Alu_ONE___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_ONE___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_ONE;
static lean_once_cell_t lp_alu_Alu_C___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_C___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_C;
static lean_once_cell_t lp_alu_Alu_opI___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opI___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opI;
static lean_once_cell_t lp_alu_Alu_opX___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opX___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opX;
static lean_once_cell_t lp_alu_Alu_opY___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opY___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opY;
static lean_once_cell_t lp_alu_Alu_opZ___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opZ___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opZ;
static lean_once_cell_t lp_alu_Alu_opH___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opH___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opH;
static lean_once_cell_t lp_alu_Alu_opS___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opS___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opS;
static lean_once_cell_t lp_alu_Alu_opT___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_opT___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_opT;
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqV_decEq(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqV_decEq___boxed(lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqV(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqV___boxed(lean_object*, lean_object*);
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "{ "};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__0_value;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "x"};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__1 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__1_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__1_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__2 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__2_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 5}, .m_objs = {((lean_object*)(((size_t)(0) << 1) | 1)),((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__2_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__3 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__3_value;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 5, .m_capacity = 5, .m_length = 4, .m_data = " := "};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__4 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__4_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__4_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__5 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__5_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 5}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__3_value),((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__5_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__6 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__6_value;
static lean_once_cell_t lp_alu_Alu_instReprV_repr___redArg___closed__7_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__7;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__8_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = ","};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__8 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__8_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__9_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__8_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__9 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__9_value;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__10_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "y"};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__10 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__10_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__11_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__10_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__11 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__11_value;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__12_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "z"};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__12 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__12_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__13_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__12_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__13 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__13_value;
static const lean_string_object lp_alu_Alu_instReprV_repr___redArg___closed__14_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = " }"};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__14 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__14_value;
static lean_once_cell_t lp_alu_Alu_instReprV_repr___redArg___closed__15_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__15;
static lean_once_cell_t lp_alu_Alu_instReprV_repr___redArg___closed__16_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__16;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__17_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__0_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__17 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__17_value;
static const lean_ctor_object lp_alu_Alu_instReprV_repr___redArg___closed__18_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__14_value)}};
static const lean_object* lp_alu_Alu_instReprV_repr___redArg___closed__18 = (const lean_object*)&lp_alu_Alu_instReprV_repr___redArg___closed__18_value;
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr___boxed(lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_instReprV___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_instReprV_repr___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_instReprV___closed__0 = (const lean_object*)&lp_alu_Alu_instReprV___closed__0_value;
LEAN_EXPORT const lean_object* lp_alu_Alu_instReprV = (const lean_object*)&lp_alu_Alu_instReprV___closed__0_value;
LEAN_EXPORT uint8_t lp_alu_Alu_instBEqV_beq(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instBEqV_beq___boxed(lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_instBEqV___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_instBEqV_beq___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_instBEqV___closed__0 = (const lean_object*)&lp_alu_Alu_instBEqV___closed__0_value;
LEAN_EXPORT const lean_object* lp_alu_Alu_instBEqV = (const lean_object*)&lp_alu_Alu_instBEqV___closed__0_value;
static lean_once_cell_t lp_alu_Alu_init___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_init___closed__0;
static lean_once_cell_t lp_alu_Alu_init___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_init___closed__1;
LEAN_EXPORT lean_object* lp_alu_Alu_init;
static lean_once_cell_t lp_alu_Alu_tRot___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_tRot___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_tRot(lean_object*, lean_object*, uint8_t);
LEAN_EXPORT lean_object* lp_alu_Alu_tRot___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_step(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_step___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_p0Numerator(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_p0Numerator___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorIdx(uint8_t);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorIdx___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_toCtorIdx(uint8_t);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_toCtorIdx___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim(lean_object*, lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___boxed(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_alu_Alu_Pole_ofNat(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ofNat___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqPole(uint8_t, uint8_t);
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqPole___boxed(lean_object*, lean_object*);
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.px"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__0 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__0_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__0_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__1 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__1_value;
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.nx"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__2 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__2_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__2_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__3 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__3_value;
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.py"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__4 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__4_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__4_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__5 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__5_value;
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.ny"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__6 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__6_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__7_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__6_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__7 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__7_value;
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__8_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.pz"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__8 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__8_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__9_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__8_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__9 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__9_value;
static const lean_string_object lp_alu_Alu_instReprPole_repr___closed__10_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 12, .m_capacity = 12, .m_length = 11, .m_data = "Alu.Pole.nz"};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__10 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__10_value;
static const lean_ctor_object lp_alu_Alu_instReprPole_repr___closed__11_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_alu_Alu_instReprPole_repr___closed__10_value)}};
static const lean_object* lp_alu_Alu_instReprPole_repr___closed__11 = (const lean_object*)&lp_alu_Alu_instReprPole_repr___closed__11_value;
static lean_once_cell_t lp_alu_Alu_instReprPole_repr___closed__12_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_instReprPole_repr___closed__12;
static lean_once_cell_t lp_alu_Alu_instReprPole_repr___closed__13_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_instReprPole_repr___closed__13;
LEAN_EXPORT lean_object* lp_alu_Alu_instReprPole_repr(uint8_t, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_instReprPole_repr___boxed(lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_instReprPole___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_instReprPole_repr___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_instReprPole___closed__0 = (const lean_object*)&lp_alu_Alu_instReprPole___closed__0_value;
LEAN_EXPORT const lean_object* lp_alu_Alu_instReprPole = (const lean_object*)&lp_alu_Alu_instReprPole___closed__0_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(5) << 1) | 1)),((lean_object*)(((size_t)(0) << 1) | 1))}};
static const lean_object* lp_alu_Alu_poles___closed__0 = (const lean_object*)&lp_alu_Alu_poles___closed__0_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(4) << 1) | 1)),((lean_object*)&lp_alu_Alu_poles___closed__0_value)}};
static const lean_object* lp_alu_Alu_poles___closed__1 = (const lean_object*)&lp_alu_Alu_poles___closed__1_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(3) << 1) | 1)),((lean_object*)&lp_alu_Alu_poles___closed__1_value)}};
static const lean_object* lp_alu_Alu_poles___closed__2 = (const lean_object*)&lp_alu_Alu_poles___closed__2_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(2) << 1) | 1)),((lean_object*)&lp_alu_Alu_poles___closed__2_value)}};
static const lean_object* lp_alu_Alu_poles___closed__3 = (const lean_object*)&lp_alu_Alu_poles___closed__3_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(1) << 1) | 1)),((lean_object*)&lp_alu_Alu_poles___closed__3_value)}};
static const lean_object* lp_alu_Alu_poles___closed__4 = (const lean_object*)&lp_alu_Alu_poles___closed__4_value;
static const lean_ctor_object lp_alu_Alu_poles___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*2 + 0, .m_other = 2, .m_tag = 1}, .m_objs = {((lean_object*)(((size_t)(0) << 1) | 1)),((lean_object*)&lp_alu_Alu_poles___closed__4_value)}};
static const lean_object* lp_alu_Alu_poles___closed__5 = (const lean_object*)&lp_alu_Alu_poles___closed__5_value;
LEAN_EXPORT const lean_object* lp_alu_Alu_poles = (const lean_object*)&lp_alu_Alu_poles___closed__5_value;
static lean_once_cell_t lp_alu_Alu_enc___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__0;
static lean_once_cell_t lp_alu_Alu_enc___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__1;
static lean_once_cell_t lp_alu_Alu_enc___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__2;
static lean_once_cell_t lp_alu_Alu_enc___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__3;
static lean_once_cell_t lp_alu_Alu_enc___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__4;
static lean_once_cell_t lp_alu_Alu_enc___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_enc___closed__5;
LEAN_EXPORT lean_object* lp_alu_Alu_enc(uint8_t);
LEAN_EXPORT lean_object* lp_alu_Alu_enc___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_alu_List_any___at___00Alu_isPole_spec__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_any___at___00Alu_isPole_spec__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_alu_Alu_isPole(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_isPole___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_find_x3f___at___00Alu_dec_spec__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_find_x3f___at___00Alu_dec_spec__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_dec(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_dec___boxed(lean_object*);
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__0;
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__1;
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__2;
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__3;
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__4;
static lean_once_cell_t lp_alu_Alu_cliffordOps___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_cliffordOps___closed__5;
LEAN_EXPORT lean_object* lp_alu_Alu_cliffordOps;
static lean_once_cell_t lp_alu_Alu_tFloor___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_tFloor___closed__0;
LEAN_EXPORT lean_object* lp_alu_Alu_tFloor(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tFloor___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg___lam__0(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg___lam__0___boxed(lean_object*);
static const lean_closure_object lp_alu_Alu_sx___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_sx___redArg___lam__0___boxed, .m_arity = 1, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_sx___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_sx___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sx(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sx___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg___lam__0(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg___lam__0___boxed(lean_object*);
static const lean_closure_object lp_alu_Alu_sy___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_sy___redArg___lam__0___boxed, .m_arity = 1, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_sy___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_sy___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sy(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sy___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg___lam__0(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg___lam__0___boxed(lean_object*);
static const lean_closure_object lp_alu_Alu_sz___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_sz___redArg___lam__0___boxed, .m_arity = 1, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_sz___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_sz___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sz(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sz___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg___lam__0(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg___lam__0___boxed(lean_object*);
static const lean_closure_object lp_alu_Alu_neg16___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_neg16___redArg___lam__0___boxed, .m_arity = 1, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_neg16___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_neg16___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_neg16(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___redArg___lam__0(lean_object*);
static const lean_closure_object lp_alu_Alu_sext32___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_sext32___redArg___lam__0, .m_arity = 1, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Alu_sext32___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_sext32___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sext32(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__1(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__1___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__2(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__2___boxed(lean_object*, lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_scaleHw___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_scaleHw___redArg___lam__1___boxed, .m_arity = 3, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(32) << 1) | 1))} };
static const lean_object* lp_alu_Alu_scaleHw___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_scaleHw___redArg___closed__0_value;
static const lean_closure_object lp_alu_Alu_scaleHw___redArg___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_scaleHw___redArg___lam__0___boxed, .m_arity = 2, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(32) << 1) | 1))} };
static const lean_object* lp_alu_Alu_scaleHw___redArg___closed__1 = (const lean_object*)&lp_alu_Alu_scaleHw___redArg___closed__1_value;
static lean_once_cell_t lp_alu_Alu_scaleHw___redArg___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_scaleHw___redArg___closed__2;
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__0(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__1(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__1___boxed(lean_object*, lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_tRotSub___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_tRotSub___redArg___lam__1___boxed, .m_arity = 3, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(32) << 1) | 1))} };
static const lean_object* lp_alu_Alu_tRotSub___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_tRotSub___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg___lam__1(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg___lam__1___boxed(lean_object*, lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_tRotAdd___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_tRotAdd___redArg___lam__1___boxed, .m_arity = 3, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(32) << 1) | 1))} };
static const lean_object* lp_alu_Alu_tRotAdd___redArg___closed__0 = (const lean_object*)&lp_alu_Alu_tRotAdd___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___boxed(lean_object*, lean_object*, lean_object*);
static lean_once_cell_t lp_alu_Alu_initPacked___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_initPacked___closed__0;
static lean_once_cell_t lp_alu_Alu_initPacked___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_initPacked___closed__1;
LEAN_EXPORT lean_object* lp_alu_Alu_initPacked;
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___lam__0(lean_object*, lean_object*, lean_object*);
static const lean_closure_object lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)l_Nat_decEq___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___closed__0 = (const lean_object*)&lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__0(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__2(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__2___boxed(lean_object*, lean_object*, lean_object*);
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__0;
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__1;
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__2;
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__3;
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__4;
static lean_once_cell_t lp_alu_Alu_alu___lam__3___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___lam__3___closed__5;
static const lean_closure_object lp_alu_Alu_alu___lam__3___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_alu___lam__2___boxed, .m_arity = 3, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(16) << 1) | 1))} };
static const lean_object* lp_alu_Alu_alu___lam__3___closed__6 = (const lean_object*)&lp_alu_Alu_alu___lam__3___closed__6_value;
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__3(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__3___boxed(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__6(lean_object*, lean_object*, lean_object*, lean_object*);
static const lean_closure_object lp_alu_Alu_alu___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*1, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_alu_Alu_tRotAdd___redArg___lam__1___boxed, .m_arity = 3, .m_num_fixed = 1, .m_objs = {((lean_object*)(((size_t)(16) << 1) | 1))} };
static const lean_object* lp_alu_Alu_alu___closed__0 = (const lean_object*)&lp_alu_Alu_alu___closed__0_value;
static lean_once_cell_t lp_alu_Alu_alu___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_Alu_alu___closed__1;
LEAN_EXPORT lean_object* lp_alu_Alu_alu(lean_object*, lean_object*);
static lean_object* _init_lp_alu_Alu_ONE___closed__0(void){
_start:
{
lean_object* v___x_1_; lean_object* v___x_2_; lean_object* v___x_3_; 
v___x_1_ = lean_unsigned_to_nat(16384u);
v___x_2_ = lean_unsigned_to_nat(16u);
v___x_3_ = l_BitVec_ofNat(v___x_2_, v___x_1_);
return v___x_3_;
}
}
static lean_object* _init_lp_alu_Alu_ONE(void){
_start:
{
lean_object* v___x_4_; 
v___x_4_ = lean_obj_once(&lp_alu_Alu_ONE___closed__0, &lp_alu_Alu_ONE___closed__0_once, _init_lp_alu_Alu_ONE___closed__0);
return v___x_4_;
}
}
static lean_object* _init_lp_alu_Alu_C___closed__0(void){
_start:
{
lean_object* v___x_5_; lean_object* v___x_6_; 
v___x_5_ = lean_unsigned_to_nat(11585u);
v___x_6_ = lean_nat_to_int(v___x_5_);
return v___x_6_;
}
}
static lean_object* _init_lp_alu_Alu_C(void){
_start:
{
lean_object* v___x_7_; 
v___x_7_ = lean_obj_once(&lp_alu_Alu_C___closed__0, &lp_alu_Alu_C___closed__0_once, _init_lp_alu_Alu_C___closed__0);
return v___x_7_;
}
}
static lean_object* _init_lp_alu_Alu_opI___closed__0(void){
_start:
{
lean_object* v___x_8_; lean_object* v___x_9_; lean_object* v___x_10_; 
v___x_8_ = lean_unsigned_to_nat(0u);
v___x_9_ = lean_unsigned_to_nat(3u);
v___x_10_ = l_BitVec_ofNat(v___x_9_, v___x_8_);
return v___x_10_;
}
}
static lean_object* _init_lp_alu_Alu_opI(void){
_start:
{
lean_object* v___x_11_; 
v___x_11_ = lean_obj_once(&lp_alu_Alu_opI___closed__0, &lp_alu_Alu_opI___closed__0_once, _init_lp_alu_Alu_opI___closed__0);
return v___x_11_;
}
}
static lean_object* _init_lp_alu_Alu_opX___closed__0(void){
_start:
{
lean_object* v___x_12_; lean_object* v___x_13_; lean_object* v___x_14_; 
v___x_12_ = lean_unsigned_to_nat(1u);
v___x_13_ = lean_unsigned_to_nat(3u);
v___x_14_ = l_BitVec_ofNat(v___x_13_, v___x_12_);
return v___x_14_;
}
}
static lean_object* _init_lp_alu_Alu_opX(void){
_start:
{
lean_object* v___x_15_; 
v___x_15_ = lean_obj_once(&lp_alu_Alu_opX___closed__0, &lp_alu_Alu_opX___closed__0_once, _init_lp_alu_Alu_opX___closed__0);
return v___x_15_;
}
}
static lean_object* _init_lp_alu_Alu_opY___closed__0(void){
_start:
{
lean_object* v___x_16_; lean_object* v___x_17_; lean_object* v___x_18_; 
v___x_16_ = lean_unsigned_to_nat(2u);
v___x_17_ = lean_unsigned_to_nat(3u);
v___x_18_ = l_BitVec_ofNat(v___x_17_, v___x_16_);
return v___x_18_;
}
}
static lean_object* _init_lp_alu_Alu_opY(void){
_start:
{
lean_object* v___x_19_; 
v___x_19_ = lean_obj_once(&lp_alu_Alu_opY___closed__0, &lp_alu_Alu_opY___closed__0_once, _init_lp_alu_Alu_opY___closed__0);
return v___x_19_;
}
}
static lean_object* _init_lp_alu_Alu_opZ___closed__0(void){
_start:
{
lean_object* v___x_20_; lean_object* v___x_21_; 
v___x_20_ = lean_unsigned_to_nat(3u);
v___x_21_ = l_BitVec_ofNat(v___x_20_, v___x_20_);
return v___x_21_;
}
}
static lean_object* _init_lp_alu_Alu_opZ(void){
_start:
{
lean_object* v___x_22_; 
v___x_22_ = lean_obj_once(&lp_alu_Alu_opZ___closed__0, &lp_alu_Alu_opZ___closed__0_once, _init_lp_alu_Alu_opZ___closed__0);
return v___x_22_;
}
}
static lean_object* _init_lp_alu_Alu_opH___closed__0(void){
_start:
{
lean_object* v___x_23_; lean_object* v___x_24_; lean_object* v___x_25_; 
v___x_23_ = lean_unsigned_to_nat(4u);
v___x_24_ = lean_unsigned_to_nat(3u);
v___x_25_ = l_BitVec_ofNat(v___x_24_, v___x_23_);
return v___x_25_;
}
}
static lean_object* _init_lp_alu_Alu_opH(void){
_start:
{
lean_object* v___x_26_; 
v___x_26_ = lean_obj_once(&lp_alu_Alu_opH___closed__0, &lp_alu_Alu_opH___closed__0_once, _init_lp_alu_Alu_opH___closed__0);
return v___x_26_;
}
}
static lean_object* _init_lp_alu_Alu_opS___closed__0(void){
_start:
{
lean_object* v___x_27_; lean_object* v___x_28_; lean_object* v___x_29_; 
v___x_27_ = lean_unsigned_to_nat(5u);
v___x_28_ = lean_unsigned_to_nat(3u);
v___x_29_ = l_BitVec_ofNat(v___x_28_, v___x_27_);
return v___x_29_;
}
}
static lean_object* _init_lp_alu_Alu_opS(void){
_start:
{
lean_object* v___x_30_; 
v___x_30_ = lean_obj_once(&lp_alu_Alu_opS___closed__0, &lp_alu_Alu_opS___closed__0_once, _init_lp_alu_Alu_opS___closed__0);
return v___x_30_;
}
}
static lean_object* _init_lp_alu_Alu_opT___closed__0(void){
_start:
{
lean_object* v___x_31_; lean_object* v___x_32_; lean_object* v___x_33_; 
v___x_31_ = lean_unsigned_to_nat(6u);
v___x_32_ = lean_unsigned_to_nat(3u);
v___x_33_ = l_BitVec_ofNat(v___x_32_, v___x_31_);
return v___x_33_;
}
}
static lean_object* _init_lp_alu_Alu_opT(void){
_start:
{
lean_object* v___x_34_; 
v___x_34_ = lean_obj_once(&lp_alu_Alu_opT___closed__0, &lp_alu_Alu_opT___closed__0_once, _init_lp_alu_Alu_opT___closed__0);
return v___x_34_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqV_decEq(lean_object* v_x_35_, lean_object* v_x_36_){
_start:
{
lean_object* v_x_37_; lean_object* v_y_38_; lean_object* v_z_39_; lean_object* v_x_40_; lean_object* v_y_41_; lean_object* v_z_42_; uint8_t v___x_43_; 
v_x_37_ = lean_ctor_get(v_x_35_, 0);
v_y_38_ = lean_ctor_get(v_x_35_, 1);
v_z_39_ = lean_ctor_get(v_x_35_, 2);
v_x_40_ = lean_ctor_get(v_x_36_, 0);
v_y_41_ = lean_ctor_get(v_x_36_, 1);
v_z_42_ = lean_ctor_get(v_x_36_, 2);
v___x_43_ = lean_nat_dec_eq(v_x_37_, v_x_40_);
if (v___x_43_ == 0)
{
return v___x_43_;
}
else
{
uint8_t v___x_44_; 
v___x_44_ = lean_nat_dec_eq(v_y_38_, v_y_41_);
if (v___x_44_ == 0)
{
return v___x_44_;
}
else
{
uint8_t v___x_45_; 
v___x_45_ = lean_nat_dec_eq(v_z_39_, v_z_42_);
return v___x_45_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqV_decEq___boxed(lean_object* v_x_46_, lean_object* v_x_47_){
_start:
{
uint8_t v_res_48_; lean_object* v_r_49_; 
v_res_48_ = lp_alu_Alu_instDecidableEqV_decEq(v_x_46_, v_x_47_);
lean_dec_ref(v_x_47_);
lean_dec_ref(v_x_46_);
v_r_49_ = lean_box(v_res_48_);
return v_r_49_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqV(lean_object* v_x_50_, lean_object* v_x_51_){
_start:
{
uint8_t v___x_52_; 
v___x_52_ = lp_alu_Alu_instDecidableEqV_decEq(v_x_50_, v_x_51_);
return v___x_52_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqV___boxed(lean_object* v_x_53_, lean_object* v_x_54_){
_start:
{
uint8_t v_res_55_; lean_object* v_r_56_; 
v_res_55_ = lp_alu_Alu_instDecidableEqV(v_x_53_, v_x_54_);
lean_dec_ref(v_x_54_);
lean_dec_ref(v_x_53_);
v_r_56_ = lean_box(v_res_55_);
return v_r_56_;
}
}
static lean_object* _init_lp_alu_Alu_instReprV_repr___redArg___closed__7(void){
_start:
{
lean_object* v___x_70_; lean_object* v___x_71_; 
v___x_70_ = lean_unsigned_to_nat(5u);
v___x_71_ = lean_nat_to_int(v___x_70_);
return v___x_71_;
}
}
static lean_object* _init_lp_alu_Alu_instReprV_repr___redArg___closed__15(void){
_start:
{
lean_object* v___x_82_; lean_object* v___x_83_; 
v___x_82_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__0));
v___x_83_ = lean_string_length(v___x_82_);
return v___x_83_;
}
}
static lean_object* _init_lp_alu_Alu_instReprV_repr___redArg___closed__16(void){
_start:
{
lean_object* v___x_84_; lean_object* v___x_85_; 
v___x_84_ = lean_obj_once(&lp_alu_Alu_instReprV_repr___redArg___closed__15, &lp_alu_Alu_instReprV_repr___redArg___closed__15_once, _init_lp_alu_Alu_instReprV_repr___redArg___closed__15);
v___x_85_ = lean_nat_to_int(v___x_84_);
return v___x_85_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr___redArg(lean_object* v_x_90_){
_start:
{
lean_object* v_x_91_; lean_object* v_y_92_; lean_object* v_z_93_; lean_object* v___x_94_; lean_object* v___x_95_; lean_object* v___x_96_; lean_object* v___x_97_; lean_object* v___x_98_; lean_object* v___x_99_; uint8_t v___x_100_; lean_object* v___x_101_; lean_object* v___x_102_; lean_object* v___x_103_; lean_object* v___x_104_; lean_object* v___x_105_; lean_object* v___x_106_; lean_object* v___x_107_; lean_object* v___x_108_; lean_object* v___x_109_; lean_object* v___x_110_; lean_object* v___x_111_; lean_object* v___x_112_; lean_object* v___x_113_; lean_object* v___x_114_; lean_object* v___x_115_; lean_object* v___x_116_; lean_object* v___x_117_; lean_object* v___x_118_; lean_object* v___x_119_; lean_object* v___x_120_; lean_object* v___x_121_; lean_object* v___x_122_; lean_object* v___x_123_; lean_object* v___x_124_; lean_object* v___x_125_; lean_object* v___x_126_; lean_object* v___x_127_; lean_object* v___x_128_; lean_object* v___x_129_; 
v_x_91_ = lean_ctor_get(v_x_90_, 0);
lean_inc(v_x_91_);
v_y_92_ = lean_ctor_get(v_x_90_, 1);
lean_inc(v_y_92_);
v_z_93_ = lean_ctor_get(v_x_90_, 2);
lean_inc(v_z_93_);
lean_dec_ref(v_x_90_);
v___x_94_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__5));
v___x_95_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__6));
v___x_96_ = lean_obj_once(&lp_alu_Alu_instReprV_repr___redArg___closed__7, &lp_alu_Alu_instReprV_repr___redArg___closed__7_once, _init_lp_alu_Alu_instReprV_repr___redArg___closed__7);
v___x_97_ = lean_unsigned_to_nat(16u);
v___x_98_ = l_BitVec_repr(v___x_97_, v_x_91_);
v___x_99_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_99_, 0, v___x_96_);
lean_ctor_set(v___x_99_, 1, v___x_98_);
v___x_100_ = 0;
v___x_101_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_101_, 0, v___x_99_);
lean_ctor_set_uint8(v___x_101_, sizeof(void*)*1, v___x_100_);
v___x_102_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_102_, 0, v___x_95_);
lean_ctor_set(v___x_102_, 1, v___x_101_);
v___x_103_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__9));
v___x_104_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_104_, 0, v___x_102_);
lean_ctor_set(v___x_104_, 1, v___x_103_);
v___x_105_ = lean_box(1);
v___x_106_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_106_, 0, v___x_104_);
lean_ctor_set(v___x_106_, 1, v___x_105_);
v___x_107_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__11));
v___x_108_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_108_, 0, v___x_106_);
lean_ctor_set(v___x_108_, 1, v___x_107_);
v___x_109_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_109_, 0, v___x_108_);
lean_ctor_set(v___x_109_, 1, v___x_94_);
v___x_110_ = l_BitVec_repr(v___x_97_, v_y_92_);
v___x_111_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_111_, 0, v___x_96_);
lean_ctor_set(v___x_111_, 1, v___x_110_);
v___x_112_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_112_, 0, v___x_111_);
lean_ctor_set_uint8(v___x_112_, sizeof(void*)*1, v___x_100_);
v___x_113_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_113_, 0, v___x_109_);
lean_ctor_set(v___x_113_, 1, v___x_112_);
v___x_114_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_114_, 0, v___x_113_);
lean_ctor_set(v___x_114_, 1, v___x_103_);
v___x_115_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_115_, 0, v___x_114_);
lean_ctor_set(v___x_115_, 1, v___x_105_);
v___x_116_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__13));
v___x_117_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_117_, 0, v___x_115_);
lean_ctor_set(v___x_117_, 1, v___x_116_);
v___x_118_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_118_, 0, v___x_117_);
lean_ctor_set(v___x_118_, 1, v___x_94_);
v___x_119_ = l_BitVec_repr(v___x_97_, v_z_93_);
v___x_120_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_120_, 0, v___x_96_);
lean_ctor_set(v___x_120_, 1, v___x_119_);
v___x_121_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_121_, 0, v___x_120_);
lean_ctor_set_uint8(v___x_121_, sizeof(void*)*1, v___x_100_);
v___x_122_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_122_, 0, v___x_118_);
lean_ctor_set(v___x_122_, 1, v___x_121_);
v___x_123_ = lean_obj_once(&lp_alu_Alu_instReprV_repr___redArg___closed__16, &lp_alu_Alu_instReprV_repr___redArg___closed__16_once, _init_lp_alu_Alu_instReprV_repr___redArg___closed__16);
v___x_124_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__17));
v___x_125_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_125_, 0, v___x_124_);
lean_ctor_set(v___x_125_, 1, v___x_122_);
v___x_126_ = ((lean_object*)(lp_alu_Alu_instReprV_repr___redArg___closed__18));
v___x_127_ = lean_alloc_ctor(5, 2, 0);
lean_ctor_set(v___x_127_, 0, v___x_125_);
lean_ctor_set(v___x_127_, 1, v___x_126_);
v___x_128_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_128_, 0, v___x_123_);
lean_ctor_set(v___x_128_, 1, v___x_127_);
v___x_129_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_129_, 0, v___x_128_);
lean_ctor_set_uint8(v___x_129_, sizeof(void*)*1, v___x_100_);
return v___x_129_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr(lean_object* v_x_130_, lean_object* v_prec_131_){
_start:
{
lean_object* v___x_132_; 
v___x_132_ = lp_alu_Alu_instReprV_repr___redArg(v_x_130_);
return v___x_132_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instReprV_repr___boxed(lean_object* v_x_133_, lean_object* v_prec_134_){
_start:
{
lean_object* v_res_135_; 
v_res_135_ = lp_alu_Alu_instReprV_repr(v_x_133_, v_prec_134_);
lean_dec(v_prec_134_);
return v_res_135_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_instBEqV_beq(lean_object* v_x_138_, lean_object* v_x_139_){
_start:
{
lean_object* v_x_140_; lean_object* v_y_141_; lean_object* v_z_142_; lean_object* v_x_143_; lean_object* v_y_144_; lean_object* v_z_145_; uint8_t v___x_146_; 
v_x_140_ = lean_ctor_get(v_x_138_, 0);
v_y_141_ = lean_ctor_get(v_x_138_, 1);
v_z_142_ = lean_ctor_get(v_x_138_, 2);
v_x_143_ = lean_ctor_get(v_x_139_, 0);
v_y_144_ = lean_ctor_get(v_x_139_, 1);
v_z_145_ = lean_ctor_get(v_x_139_, 2);
v___x_146_ = lean_nat_dec_eq(v_x_140_, v_x_143_);
if (v___x_146_ == 0)
{
return v___x_146_;
}
else
{
uint8_t v___x_147_; 
v___x_147_ = lean_nat_dec_eq(v_y_141_, v_y_144_);
if (v___x_147_ == 0)
{
return v___x_147_;
}
else
{
uint8_t v___x_148_; 
v___x_148_ = lean_nat_dec_eq(v_z_142_, v_z_145_);
return v___x_148_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instBEqV_beq___boxed(lean_object* v_x_149_, lean_object* v_x_150_){
_start:
{
uint8_t v_res_151_; lean_object* v_r_152_; 
v_res_151_ = lp_alu_Alu_instBEqV_beq(v_x_149_, v_x_150_);
lean_dec_ref(v_x_150_);
lean_dec_ref(v_x_149_);
v_r_152_ = lean_box(v_res_151_);
return v_r_152_;
}
}
static lean_object* _init_lp_alu_Alu_init___closed__0(void){
_start:
{
lean_object* v___x_155_; lean_object* v___x_156_; lean_object* v___x_157_; 
v___x_155_ = lean_unsigned_to_nat(0u);
v___x_156_ = lean_unsigned_to_nat(16u);
v___x_157_ = l_BitVec_ofNat(v___x_156_, v___x_155_);
return v___x_157_;
}
}
static lean_object* _init_lp_alu_Alu_init___closed__1(void){
_start:
{
lean_object* v___x_158_; lean_object* v___x_159_; lean_object* v___x_160_; 
v___x_158_ = lp_alu_Alu_ONE;
v___x_159_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_160_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_160_, 0, v___x_159_);
lean_ctor_set(v___x_160_, 1, v___x_159_);
lean_ctor_set(v___x_160_, 2, v___x_158_);
return v___x_160_;
}
}
static lean_object* _init_lp_alu_Alu_init(void){
_start:
{
lean_object* v___x_161_; 
v___x_161_ = lean_obj_once(&lp_alu_Alu_init___closed__1, &lp_alu_Alu_init___closed__1_once, _init_lp_alu_Alu_init___closed__1);
return v___x_161_;
}
}
static lean_object* _init_lp_alu_Alu_tRot___closed__0(void){
_start:
{
lean_object* v___x_162_; lean_object* v___x_163_; lean_object* v___x_164_; 
v___x_162_ = lean_unsigned_to_nat(11585u);
v___x_163_ = lean_unsigned_to_nat(32u);
v___x_164_ = l_BitVec_ofNat(v___x_163_, v___x_162_);
return v___x_164_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRot(lean_object* v_a_165_, lean_object* v_b_166_, uint8_t v_sub_167_){
_start:
{
lean_object* v___x_168_; lean_object* v___x_169_; lean_object* v___y_171_; lean_object* v_a32_178_; lean_object* v_b32_179_; 
v___x_168_ = lean_unsigned_to_nat(16u);
v___x_169_ = lean_unsigned_to_nat(32u);
v_a32_178_ = l_BitVec_signExtend(v___x_168_, v___x_169_, v_a_165_);
v_b32_179_ = l_BitVec_signExtend(v___x_168_, v___x_169_, v_b_166_);
if (v_sub_167_ == 0)
{
lean_object* v___x_180_; 
v___x_180_ = l_BitVec_add(v___x_169_, v_a32_178_, v_b32_179_);
lean_dec(v_b32_179_);
lean_dec(v_a32_178_);
v___y_171_ = v___x_180_;
goto v___jp_170_;
}
else
{
lean_object* v___x_181_; 
v___x_181_ = l_BitVec_sub(v___x_169_, v_a32_178_, v_b32_179_);
lean_dec(v_b32_179_);
lean_dec(v_a32_178_);
v___y_171_ = v___x_181_;
goto v___jp_170_;
}
v___jp_170_:
{
lean_object* v___x_172_; lean_object* v___x_173_; lean_object* v___x_174_; lean_object* v___x_175_; lean_object* v___x_176_; lean_object* v___x_177_; 
v___x_172_ = lean_unsigned_to_nat(0u);
v___x_173_ = lean_obj_once(&lp_alu_Alu_tRot___closed__0, &lp_alu_Alu_tRot___closed__0_once, _init_lp_alu_Alu_tRot___closed__0);
v___x_174_ = l_BitVec_mul(v___x_169_, v___y_171_, v___x_173_);
lean_dec(v___y_171_);
v___x_175_ = lean_unsigned_to_nat(14u);
v___x_176_ = l_BitVec_sshiftRight(v___x_169_, v___x_174_, v___x_175_);
v___x_177_ = l_BitVec_extractLsb_x27___redArg(v___x_172_, v___x_168_, v___x_176_);
lean_dec(v___x_176_);
return v___x_177_;
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRot___boxed(lean_object* v_a_182_, lean_object* v_b_183_, lean_object* v_sub_184_){
_start:
{
uint8_t v_sub_boxed_185_; lean_object* v_res_186_; 
v_sub_boxed_185_ = lean_unbox(v_sub_184_);
v_res_186_ = lp_alu_Alu_tRot(v_a_182_, v_b_183_, v_sub_boxed_185_);
return v_res_186_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_step(lean_object* v_op_187_, lean_object* v_v_188_){
_start:
{
lean_object* v___x_189_; uint8_t v___x_190_; 
v___x_189_ = lp_alu_Alu_opX;
v___x_190_ = lean_nat_dec_eq(v_op_187_, v___x_189_);
if (v___x_190_ == 0)
{
lean_object* v___x_191_; uint8_t v___x_192_; 
v___x_191_ = lp_alu_Alu_opY;
v___x_192_ = lean_nat_dec_eq(v_op_187_, v___x_191_);
if (v___x_192_ == 0)
{
lean_object* v___x_193_; uint8_t v___x_194_; 
v___x_193_ = lp_alu_Alu_opZ;
v___x_194_ = lean_nat_dec_eq(v_op_187_, v___x_193_);
if (v___x_194_ == 0)
{
lean_object* v___x_195_; uint8_t v___x_196_; 
v___x_195_ = lp_alu_Alu_opH;
v___x_196_ = lean_nat_dec_eq(v_op_187_, v___x_195_);
if (v___x_196_ == 0)
{
lean_object* v___x_197_; uint8_t v___x_198_; 
v___x_197_ = lp_alu_Alu_opS;
v___x_198_ = lean_nat_dec_eq(v_op_187_, v___x_197_);
if (v___x_198_ == 0)
{
lean_object* v___x_199_; uint8_t v___x_200_; 
v___x_199_ = lp_alu_Alu_opT;
v___x_200_ = lean_nat_dec_eq(v_op_187_, v___x_199_);
if (v___x_200_ == 0)
{
return v_v_188_;
}
else
{
lean_object* v_x_201_; lean_object* v_y_202_; lean_object* v_z_203_; lean_object* v___x_205_; uint8_t v_isShared_206_; uint8_t v_isSharedCheck_212_; 
v_x_201_ = lean_ctor_get(v_v_188_, 0);
v_y_202_ = lean_ctor_get(v_v_188_, 1);
v_z_203_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_212_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_212_ == 0)
{
v___x_205_ = v_v_188_;
v_isShared_206_ = v_isSharedCheck_212_;
goto v_resetjp_204_;
}
else
{
lean_inc(v_z_203_);
lean_inc(v_y_202_);
lean_inc(v_x_201_);
lean_dec(v_v_188_);
v___x_205_ = lean_box(0);
v_isShared_206_ = v_isSharedCheck_212_;
goto v_resetjp_204_;
}
v_resetjp_204_:
{
lean_object* v___x_207_; lean_object* v___x_208_; lean_object* v___x_210_; 
lean_inc(v_y_202_);
lean_inc(v_x_201_);
v___x_207_ = lp_alu_Alu_tRot(v_x_201_, v_y_202_, v___x_200_);
v___x_208_ = lp_alu_Alu_tRot(v_x_201_, v_y_202_, v___x_198_);
if (v_isShared_206_ == 0)
{
lean_ctor_set(v___x_205_, 1, v___x_208_);
lean_ctor_set(v___x_205_, 0, v___x_207_);
v___x_210_ = v___x_205_;
goto v_reusejp_209_;
}
else
{
lean_object* v_reuseFailAlloc_211_; 
v_reuseFailAlloc_211_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_211_, 0, v___x_207_);
lean_ctor_set(v_reuseFailAlloc_211_, 1, v___x_208_);
lean_ctor_set(v_reuseFailAlloc_211_, 2, v_z_203_);
v___x_210_ = v_reuseFailAlloc_211_;
goto v_reusejp_209_;
}
v_reusejp_209_:
{
return v___x_210_;
}
}
}
}
else
{
lean_object* v_x_213_; lean_object* v_y_214_; lean_object* v_z_215_; lean_object* v___x_217_; uint8_t v_isShared_218_; uint8_t v_isSharedCheck_224_; 
v_x_213_ = lean_ctor_get(v_v_188_, 0);
v_y_214_ = lean_ctor_get(v_v_188_, 1);
v_z_215_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_224_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_224_ == 0)
{
v___x_217_ = v_v_188_;
v_isShared_218_ = v_isSharedCheck_224_;
goto v_resetjp_216_;
}
else
{
lean_inc(v_z_215_);
lean_inc(v_y_214_);
lean_inc(v_x_213_);
lean_dec(v_v_188_);
v___x_217_ = lean_box(0);
v_isShared_218_ = v_isSharedCheck_224_;
goto v_resetjp_216_;
}
v_resetjp_216_:
{
lean_object* v___x_219_; lean_object* v___x_220_; lean_object* v___x_222_; 
v___x_219_ = lean_unsigned_to_nat(16u);
v___x_220_ = l_BitVec_neg(v___x_219_, v_y_214_);
lean_dec(v_y_214_);
if (v_isShared_218_ == 0)
{
lean_ctor_set(v___x_217_, 1, v_x_213_);
lean_ctor_set(v___x_217_, 0, v___x_220_);
v___x_222_ = v___x_217_;
goto v_reusejp_221_;
}
else
{
lean_object* v_reuseFailAlloc_223_; 
v_reuseFailAlloc_223_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_223_, 0, v___x_220_);
lean_ctor_set(v_reuseFailAlloc_223_, 1, v_x_213_);
lean_ctor_set(v_reuseFailAlloc_223_, 2, v_z_215_);
v___x_222_ = v_reuseFailAlloc_223_;
goto v_reusejp_221_;
}
v_reusejp_221_:
{
return v___x_222_;
}
}
}
}
else
{
lean_object* v_x_225_; lean_object* v_y_226_; lean_object* v_z_227_; lean_object* v___x_229_; uint8_t v_isShared_230_; uint8_t v_isSharedCheck_236_; 
v_x_225_ = lean_ctor_get(v_v_188_, 0);
v_y_226_ = lean_ctor_get(v_v_188_, 1);
v_z_227_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_236_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_236_ == 0)
{
v___x_229_ = v_v_188_;
v_isShared_230_ = v_isSharedCheck_236_;
goto v_resetjp_228_;
}
else
{
lean_inc(v_z_227_);
lean_inc(v_y_226_);
lean_inc(v_x_225_);
lean_dec(v_v_188_);
v___x_229_ = lean_box(0);
v_isShared_230_ = v_isSharedCheck_236_;
goto v_resetjp_228_;
}
v_resetjp_228_:
{
lean_object* v___x_231_; lean_object* v___x_232_; lean_object* v___x_234_; 
v___x_231_ = lean_unsigned_to_nat(16u);
v___x_232_ = l_BitVec_neg(v___x_231_, v_y_226_);
lean_dec(v_y_226_);
if (v_isShared_230_ == 0)
{
lean_ctor_set(v___x_229_, 2, v_x_225_);
lean_ctor_set(v___x_229_, 1, v___x_232_);
lean_ctor_set(v___x_229_, 0, v_z_227_);
v___x_234_ = v___x_229_;
goto v_reusejp_233_;
}
else
{
lean_object* v_reuseFailAlloc_235_; 
v_reuseFailAlloc_235_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_235_, 0, v_z_227_);
lean_ctor_set(v_reuseFailAlloc_235_, 1, v___x_232_);
lean_ctor_set(v_reuseFailAlloc_235_, 2, v_x_225_);
v___x_234_ = v_reuseFailAlloc_235_;
goto v_reusejp_233_;
}
v_reusejp_233_:
{
return v___x_234_;
}
}
}
}
else
{
lean_object* v_x_237_; lean_object* v_y_238_; lean_object* v_z_239_; lean_object* v___x_241_; uint8_t v_isShared_242_; uint8_t v_isSharedCheck_249_; 
v_x_237_ = lean_ctor_get(v_v_188_, 0);
v_y_238_ = lean_ctor_get(v_v_188_, 1);
v_z_239_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_249_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_249_ == 0)
{
v___x_241_ = v_v_188_;
v_isShared_242_ = v_isSharedCheck_249_;
goto v_resetjp_240_;
}
else
{
lean_inc(v_z_239_);
lean_inc(v_y_238_);
lean_inc(v_x_237_);
lean_dec(v_v_188_);
v___x_241_ = lean_box(0);
v_isShared_242_ = v_isSharedCheck_249_;
goto v_resetjp_240_;
}
v_resetjp_240_:
{
lean_object* v___x_243_; lean_object* v___x_244_; lean_object* v___x_245_; lean_object* v___x_247_; 
v___x_243_ = lean_unsigned_to_nat(16u);
v___x_244_ = l_BitVec_neg(v___x_243_, v_x_237_);
lean_dec(v_x_237_);
v___x_245_ = l_BitVec_neg(v___x_243_, v_y_238_);
lean_dec(v_y_238_);
if (v_isShared_242_ == 0)
{
lean_ctor_set(v___x_241_, 1, v___x_245_);
lean_ctor_set(v___x_241_, 0, v___x_244_);
v___x_247_ = v___x_241_;
goto v_reusejp_246_;
}
else
{
lean_object* v_reuseFailAlloc_248_; 
v_reuseFailAlloc_248_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_248_, 0, v___x_244_);
lean_ctor_set(v_reuseFailAlloc_248_, 1, v___x_245_);
lean_ctor_set(v_reuseFailAlloc_248_, 2, v_z_239_);
v___x_247_ = v_reuseFailAlloc_248_;
goto v_reusejp_246_;
}
v_reusejp_246_:
{
return v___x_247_;
}
}
}
}
else
{
lean_object* v_x_250_; lean_object* v_y_251_; lean_object* v_z_252_; lean_object* v___x_254_; uint8_t v_isShared_255_; uint8_t v_isSharedCheck_262_; 
v_x_250_ = lean_ctor_get(v_v_188_, 0);
v_y_251_ = lean_ctor_get(v_v_188_, 1);
v_z_252_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_262_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_262_ == 0)
{
v___x_254_ = v_v_188_;
v_isShared_255_ = v_isSharedCheck_262_;
goto v_resetjp_253_;
}
else
{
lean_inc(v_z_252_);
lean_inc(v_y_251_);
lean_inc(v_x_250_);
lean_dec(v_v_188_);
v___x_254_ = lean_box(0);
v_isShared_255_ = v_isSharedCheck_262_;
goto v_resetjp_253_;
}
v_resetjp_253_:
{
lean_object* v___x_256_; lean_object* v___x_257_; lean_object* v___x_258_; lean_object* v___x_260_; 
v___x_256_ = lean_unsigned_to_nat(16u);
v___x_257_ = l_BitVec_neg(v___x_256_, v_x_250_);
lean_dec(v_x_250_);
v___x_258_ = l_BitVec_neg(v___x_256_, v_z_252_);
lean_dec(v_z_252_);
if (v_isShared_255_ == 0)
{
lean_ctor_set(v___x_254_, 2, v___x_258_);
lean_ctor_set(v___x_254_, 0, v___x_257_);
v___x_260_ = v___x_254_;
goto v_reusejp_259_;
}
else
{
lean_object* v_reuseFailAlloc_261_; 
v_reuseFailAlloc_261_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_261_, 0, v___x_257_);
lean_ctor_set(v_reuseFailAlloc_261_, 1, v_y_251_);
lean_ctor_set(v_reuseFailAlloc_261_, 2, v___x_258_);
v___x_260_ = v_reuseFailAlloc_261_;
goto v_reusejp_259_;
}
v_reusejp_259_:
{
return v___x_260_;
}
}
}
}
else
{
lean_object* v_x_263_; lean_object* v_y_264_; lean_object* v_z_265_; lean_object* v___x_267_; uint8_t v_isShared_268_; uint8_t v_isSharedCheck_275_; 
v_x_263_ = lean_ctor_get(v_v_188_, 0);
v_y_264_ = lean_ctor_get(v_v_188_, 1);
v_z_265_ = lean_ctor_get(v_v_188_, 2);
v_isSharedCheck_275_ = !lean_is_exclusive(v_v_188_);
if (v_isSharedCheck_275_ == 0)
{
v___x_267_ = v_v_188_;
v_isShared_268_ = v_isSharedCheck_275_;
goto v_resetjp_266_;
}
else
{
lean_inc(v_z_265_);
lean_inc(v_y_264_);
lean_inc(v_x_263_);
lean_dec(v_v_188_);
v___x_267_ = lean_box(0);
v_isShared_268_ = v_isSharedCheck_275_;
goto v_resetjp_266_;
}
v_resetjp_266_:
{
lean_object* v___x_269_; lean_object* v___x_270_; lean_object* v___x_271_; lean_object* v___x_273_; 
v___x_269_ = lean_unsigned_to_nat(16u);
v___x_270_ = l_BitVec_neg(v___x_269_, v_y_264_);
lean_dec(v_y_264_);
v___x_271_ = l_BitVec_neg(v___x_269_, v_z_265_);
lean_dec(v_z_265_);
if (v_isShared_268_ == 0)
{
lean_ctor_set(v___x_267_, 2, v___x_271_);
lean_ctor_set(v___x_267_, 1, v___x_270_);
v___x_273_ = v___x_267_;
goto v_reusejp_272_;
}
else
{
lean_object* v_reuseFailAlloc_274_; 
v_reuseFailAlloc_274_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v_reuseFailAlloc_274_, 0, v_x_263_);
lean_ctor_set(v_reuseFailAlloc_274_, 1, v___x_270_);
lean_ctor_set(v_reuseFailAlloc_274_, 2, v___x_271_);
v___x_273_ = v_reuseFailAlloc_274_;
goto v_reusejp_272_;
}
v_reusejp_272_:
{
return v___x_273_;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_step___boxed(lean_object* v_op_276_, lean_object* v_v_277_){
_start:
{
lean_object* v_res_278_; 
v_res_278_ = lp_alu_Alu_step(v_op_276_, v_v_277_);
lean_dec(v_op_276_);
return v_res_278_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_p0Numerator(lean_object* v_v_279_){
_start:
{
lean_object* v_z_280_; lean_object* v___x_281_; lean_object* v___x_282_; lean_object* v___x_283_; 
v_z_280_ = lean_ctor_get(v_v_279_, 2);
v___x_281_ = lean_unsigned_to_nat(16u);
v___x_282_ = lp_alu_Alu_ONE;
v___x_283_ = l_BitVec_add(v___x_281_, v___x_282_, v_z_280_);
return v___x_283_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_p0Numerator___boxed(lean_object* v_v_284_){
_start:
{
lean_object* v_res_285_; 
v_res_285_ = lp_alu_Alu_p0Numerator(v_v_284_);
lean_dec_ref(v_v_284_);
return v_res_285_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorIdx(uint8_t v_x_286_){
_start:
{
switch(v_x_286_)
{
case 0:
{
lean_object* v___x_287_; 
v___x_287_ = lean_unsigned_to_nat(0u);
return v___x_287_;
}
case 1:
{
lean_object* v___x_288_; 
v___x_288_ = lean_unsigned_to_nat(1u);
return v___x_288_;
}
case 2:
{
lean_object* v___x_289_; 
v___x_289_ = lean_unsigned_to_nat(2u);
return v___x_289_;
}
case 3:
{
lean_object* v___x_290_; 
v___x_290_ = lean_unsigned_to_nat(3u);
return v___x_290_;
}
case 4:
{
lean_object* v___x_291_; 
v___x_291_ = lean_unsigned_to_nat(4u);
return v___x_291_;
}
default: 
{
lean_object* v___x_292_; 
v___x_292_ = lean_unsigned_to_nat(5u);
return v___x_292_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorIdx___boxed(lean_object* v_x_293_){
_start:
{
uint8_t v_x_boxed_294_; lean_object* v_res_295_; 
v_x_boxed_294_ = lean_unbox(v_x_293_);
v_res_295_ = lp_alu_Alu_Pole_ctorIdx(v_x_boxed_294_);
return v_res_295_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_toCtorIdx(uint8_t v_x_296_){
_start:
{
lean_object* v___x_297_; 
v___x_297_ = lp_alu_Alu_Pole_ctorIdx(v_x_296_);
return v___x_297_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_toCtorIdx___boxed(lean_object* v_x_298_){
_start:
{
uint8_t v_x_4__boxed_299_; lean_object* v_res_300_; 
v_x_4__boxed_299_ = lean_unbox(v_x_298_);
v_res_300_ = lp_alu_Alu_Pole_toCtorIdx(v_x_4__boxed_299_);
return v_res_300_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___redArg(lean_object* v_k_301_){
_start:
{
lean_inc(v_k_301_);
return v_k_301_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___redArg___boxed(lean_object* v_k_302_){
_start:
{
lean_object* v_res_303_; 
v_res_303_ = lp_alu_Alu_Pole_ctorElim___redArg(v_k_302_);
lean_dec(v_k_302_);
return v_res_303_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim(lean_object* v_motive_304_, lean_object* v_ctorIdx_305_, uint8_t v_t_306_, lean_object* v_h_307_, lean_object* v_k_308_){
_start:
{
lean_inc(v_k_308_);
return v_k_308_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ctorElim___boxed(lean_object* v_motive_309_, lean_object* v_ctorIdx_310_, lean_object* v_t_311_, lean_object* v_h_312_, lean_object* v_k_313_){
_start:
{
uint8_t v_t_boxed_314_; lean_object* v_res_315_; 
v_t_boxed_314_ = lean_unbox(v_t_311_);
v_res_315_ = lp_alu_Alu_Pole_ctorElim(v_motive_309_, v_ctorIdx_310_, v_t_boxed_314_, v_h_312_, v_k_313_);
lean_dec(v_k_313_);
lean_dec(v_ctorIdx_310_);
return v_res_315_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___redArg(lean_object* v_px_316_){
_start:
{
lean_inc(v_px_316_);
return v_px_316_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___redArg___boxed(lean_object* v_px_317_){
_start:
{
lean_object* v_res_318_; 
v_res_318_ = lp_alu_Alu_Pole_px_elim___redArg(v_px_317_);
lean_dec(v_px_317_);
return v_res_318_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim(lean_object* v_motive_319_, uint8_t v_t_320_, lean_object* v_h_321_, lean_object* v_px_322_){
_start:
{
lean_inc(v_px_322_);
return v_px_322_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_px_elim___boxed(lean_object* v_motive_323_, lean_object* v_t_324_, lean_object* v_h_325_, lean_object* v_px_326_){
_start:
{
uint8_t v_t_boxed_327_; lean_object* v_res_328_; 
v_t_boxed_327_ = lean_unbox(v_t_324_);
v_res_328_ = lp_alu_Alu_Pole_px_elim(v_motive_323_, v_t_boxed_327_, v_h_325_, v_px_326_);
lean_dec(v_px_326_);
return v_res_328_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___redArg(lean_object* v_nx_329_){
_start:
{
lean_inc(v_nx_329_);
return v_nx_329_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___redArg___boxed(lean_object* v_nx_330_){
_start:
{
lean_object* v_res_331_; 
v_res_331_ = lp_alu_Alu_Pole_nx_elim___redArg(v_nx_330_);
lean_dec(v_nx_330_);
return v_res_331_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim(lean_object* v_motive_332_, uint8_t v_t_333_, lean_object* v_h_334_, lean_object* v_nx_335_){
_start:
{
lean_inc(v_nx_335_);
return v_nx_335_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nx_elim___boxed(lean_object* v_motive_336_, lean_object* v_t_337_, lean_object* v_h_338_, lean_object* v_nx_339_){
_start:
{
uint8_t v_t_boxed_340_; lean_object* v_res_341_; 
v_t_boxed_340_ = lean_unbox(v_t_337_);
v_res_341_ = lp_alu_Alu_Pole_nx_elim(v_motive_336_, v_t_boxed_340_, v_h_338_, v_nx_339_);
lean_dec(v_nx_339_);
return v_res_341_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___redArg(lean_object* v_py_342_){
_start:
{
lean_inc(v_py_342_);
return v_py_342_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___redArg___boxed(lean_object* v_py_343_){
_start:
{
lean_object* v_res_344_; 
v_res_344_ = lp_alu_Alu_Pole_py_elim___redArg(v_py_343_);
lean_dec(v_py_343_);
return v_res_344_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim(lean_object* v_motive_345_, uint8_t v_t_346_, lean_object* v_h_347_, lean_object* v_py_348_){
_start:
{
lean_inc(v_py_348_);
return v_py_348_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_py_elim___boxed(lean_object* v_motive_349_, lean_object* v_t_350_, lean_object* v_h_351_, lean_object* v_py_352_){
_start:
{
uint8_t v_t_boxed_353_; lean_object* v_res_354_; 
v_t_boxed_353_ = lean_unbox(v_t_350_);
v_res_354_ = lp_alu_Alu_Pole_py_elim(v_motive_349_, v_t_boxed_353_, v_h_351_, v_py_352_);
lean_dec(v_py_352_);
return v_res_354_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___redArg(lean_object* v_ny_355_){
_start:
{
lean_inc(v_ny_355_);
return v_ny_355_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___redArg___boxed(lean_object* v_ny_356_){
_start:
{
lean_object* v_res_357_; 
v_res_357_ = lp_alu_Alu_Pole_ny_elim___redArg(v_ny_356_);
lean_dec(v_ny_356_);
return v_res_357_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim(lean_object* v_motive_358_, uint8_t v_t_359_, lean_object* v_h_360_, lean_object* v_ny_361_){
_start:
{
lean_inc(v_ny_361_);
return v_ny_361_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ny_elim___boxed(lean_object* v_motive_362_, lean_object* v_t_363_, lean_object* v_h_364_, lean_object* v_ny_365_){
_start:
{
uint8_t v_t_boxed_366_; lean_object* v_res_367_; 
v_t_boxed_366_ = lean_unbox(v_t_363_);
v_res_367_ = lp_alu_Alu_Pole_ny_elim(v_motive_362_, v_t_boxed_366_, v_h_364_, v_ny_365_);
lean_dec(v_ny_365_);
return v_res_367_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___redArg(lean_object* v_pz_368_){
_start:
{
lean_inc(v_pz_368_);
return v_pz_368_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___redArg___boxed(lean_object* v_pz_369_){
_start:
{
lean_object* v_res_370_; 
v_res_370_ = lp_alu_Alu_Pole_pz_elim___redArg(v_pz_369_);
lean_dec(v_pz_369_);
return v_res_370_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim(lean_object* v_motive_371_, uint8_t v_t_372_, lean_object* v_h_373_, lean_object* v_pz_374_){
_start:
{
lean_inc(v_pz_374_);
return v_pz_374_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_pz_elim___boxed(lean_object* v_motive_375_, lean_object* v_t_376_, lean_object* v_h_377_, lean_object* v_pz_378_){
_start:
{
uint8_t v_t_boxed_379_; lean_object* v_res_380_; 
v_t_boxed_379_ = lean_unbox(v_t_376_);
v_res_380_ = lp_alu_Alu_Pole_pz_elim(v_motive_375_, v_t_boxed_379_, v_h_377_, v_pz_378_);
lean_dec(v_pz_378_);
return v_res_380_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___redArg(lean_object* v_nz_381_){
_start:
{
lean_inc(v_nz_381_);
return v_nz_381_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___redArg___boxed(lean_object* v_nz_382_){
_start:
{
lean_object* v_res_383_; 
v_res_383_ = lp_alu_Alu_Pole_nz_elim___redArg(v_nz_382_);
lean_dec(v_nz_382_);
return v_res_383_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim(lean_object* v_motive_384_, uint8_t v_t_385_, lean_object* v_h_386_, lean_object* v_nz_387_){
_start:
{
lean_inc(v_nz_387_);
return v_nz_387_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_nz_elim___boxed(lean_object* v_motive_388_, lean_object* v_t_389_, lean_object* v_h_390_, lean_object* v_nz_391_){
_start:
{
uint8_t v_t_boxed_392_; lean_object* v_res_393_; 
v_t_boxed_392_ = lean_unbox(v_t_389_);
v_res_393_ = lp_alu_Alu_Pole_nz_elim(v_motive_388_, v_t_boxed_392_, v_h_390_, v_nz_391_);
lean_dec(v_nz_391_);
return v_res_393_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_Pole_ofNat(lean_object* v_n_394_){
_start:
{
lean_object* v___x_395_; uint8_t v___x_396_; 
v___x_395_ = lean_unsigned_to_nat(2u);
v___x_396_ = lean_nat_dec_le(v_n_394_, v___x_395_);
if (v___x_396_ == 0)
{
lean_object* v___x_397_; uint8_t v___x_398_; 
v___x_397_ = lean_unsigned_to_nat(3u);
v___x_398_ = lean_nat_dec_le(v_n_394_, v___x_397_);
if (v___x_398_ == 0)
{
lean_object* v___x_399_; uint8_t v___x_400_; 
v___x_399_ = lean_unsigned_to_nat(4u);
v___x_400_ = lean_nat_dec_le(v_n_394_, v___x_399_);
if (v___x_400_ == 0)
{
uint8_t v___x_401_; 
v___x_401_ = 5;
return v___x_401_;
}
else
{
uint8_t v___x_402_; 
v___x_402_ = 4;
return v___x_402_;
}
}
else
{
uint8_t v___x_403_; 
v___x_403_ = 3;
return v___x_403_;
}
}
else
{
lean_object* v___x_404_; uint8_t v___x_405_; 
v___x_404_ = lean_unsigned_to_nat(0u);
v___x_405_ = lean_nat_dec_le(v_n_394_, v___x_404_);
if (v___x_405_ == 0)
{
lean_object* v___x_406_; uint8_t v___x_407_; 
v___x_406_ = lean_unsigned_to_nat(1u);
v___x_407_ = lean_nat_dec_le(v_n_394_, v___x_406_);
if (v___x_407_ == 0)
{
uint8_t v___x_408_; 
v___x_408_ = 2;
return v___x_408_;
}
else
{
uint8_t v___x_409_; 
v___x_409_ = 1;
return v___x_409_;
}
}
else
{
uint8_t v___x_410_; 
v___x_410_ = 0;
return v___x_410_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_Pole_ofNat___boxed(lean_object* v_n_411_){
_start:
{
uint8_t v_res_412_; lean_object* v_r_413_; 
v_res_412_ = lp_alu_Alu_Pole_ofNat(v_n_411_);
lean_dec(v_n_411_);
v_r_413_ = lean_box(v_res_412_);
return v_r_413_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_instDecidableEqPole(uint8_t v_x_414_, uint8_t v_y_415_){
_start:
{
lean_object* v___x_416_; lean_object* v___x_417_; uint8_t v___x_418_; 
v___x_416_ = lp_alu_Alu_Pole_ctorIdx(v_x_414_);
v___x_417_ = lp_alu_Alu_Pole_ctorIdx(v_y_415_);
v___x_418_ = lean_nat_dec_eq(v___x_416_, v___x_417_);
lean_dec(v___x_417_);
lean_dec(v___x_416_);
return v___x_418_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instDecidableEqPole___boxed(lean_object* v_x_419_, lean_object* v_y_420_){
_start:
{
uint8_t v_x_13__boxed_421_; uint8_t v_y_14__boxed_422_; uint8_t v_res_423_; lean_object* v_r_424_; 
v_x_13__boxed_421_ = lean_unbox(v_x_419_);
v_y_14__boxed_422_ = lean_unbox(v_y_420_);
v_res_423_ = lp_alu_Alu_instDecidableEqPole(v_x_13__boxed_421_, v_y_14__boxed_422_);
v_r_424_ = lean_box(v_res_423_);
return v_r_424_;
}
}
static lean_object* _init_lp_alu_Alu_instReprPole_repr___closed__12(void){
_start:
{
lean_object* v___x_443_; lean_object* v___x_444_; 
v___x_443_ = lean_unsigned_to_nat(2u);
v___x_444_ = lean_nat_to_int(v___x_443_);
return v___x_444_;
}
}
static lean_object* _init_lp_alu_Alu_instReprPole_repr___closed__13(void){
_start:
{
lean_object* v___x_445_; lean_object* v___x_446_; 
v___x_445_ = lean_unsigned_to_nat(1u);
v___x_446_ = lean_nat_to_int(v___x_445_);
return v___x_446_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instReprPole_repr(uint8_t v_x_447_, lean_object* v_prec_448_){
_start:
{
lean_object* v___y_450_; lean_object* v___y_457_; lean_object* v___y_464_; lean_object* v___y_471_; lean_object* v___y_478_; lean_object* v___y_485_; 
switch(v_x_447_)
{
case 0:
{
lean_object* v___x_491_; uint8_t v___x_492_; 
v___x_491_ = lean_unsigned_to_nat(1024u);
v___x_492_ = lean_nat_dec_le(v___x_491_, v_prec_448_);
if (v___x_492_ == 0)
{
lean_object* v___x_493_; 
v___x_493_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_450_ = v___x_493_;
goto v___jp_449_;
}
else
{
lean_object* v___x_494_; 
v___x_494_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_450_ = v___x_494_;
goto v___jp_449_;
}
}
case 1:
{
lean_object* v___x_495_; uint8_t v___x_496_; 
v___x_495_ = lean_unsigned_to_nat(1024u);
v___x_496_ = lean_nat_dec_le(v___x_495_, v_prec_448_);
if (v___x_496_ == 0)
{
lean_object* v___x_497_; 
v___x_497_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_457_ = v___x_497_;
goto v___jp_456_;
}
else
{
lean_object* v___x_498_; 
v___x_498_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_457_ = v___x_498_;
goto v___jp_456_;
}
}
case 2:
{
lean_object* v___x_499_; uint8_t v___x_500_; 
v___x_499_ = lean_unsigned_to_nat(1024u);
v___x_500_ = lean_nat_dec_le(v___x_499_, v_prec_448_);
if (v___x_500_ == 0)
{
lean_object* v___x_501_; 
v___x_501_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_464_ = v___x_501_;
goto v___jp_463_;
}
else
{
lean_object* v___x_502_; 
v___x_502_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_464_ = v___x_502_;
goto v___jp_463_;
}
}
case 3:
{
lean_object* v___x_503_; uint8_t v___x_504_; 
v___x_503_ = lean_unsigned_to_nat(1024u);
v___x_504_ = lean_nat_dec_le(v___x_503_, v_prec_448_);
if (v___x_504_ == 0)
{
lean_object* v___x_505_; 
v___x_505_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_471_ = v___x_505_;
goto v___jp_470_;
}
else
{
lean_object* v___x_506_; 
v___x_506_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_471_ = v___x_506_;
goto v___jp_470_;
}
}
case 4:
{
lean_object* v___x_507_; uint8_t v___x_508_; 
v___x_507_ = lean_unsigned_to_nat(1024u);
v___x_508_ = lean_nat_dec_le(v___x_507_, v_prec_448_);
if (v___x_508_ == 0)
{
lean_object* v___x_509_; 
v___x_509_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_478_ = v___x_509_;
goto v___jp_477_;
}
else
{
lean_object* v___x_510_; 
v___x_510_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_478_ = v___x_510_;
goto v___jp_477_;
}
}
default: 
{
lean_object* v___x_511_; uint8_t v___x_512_; 
v___x_511_ = lean_unsigned_to_nat(1024u);
v___x_512_ = lean_nat_dec_le(v___x_511_, v_prec_448_);
if (v___x_512_ == 0)
{
lean_object* v___x_513_; 
v___x_513_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___y_485_ = v___x_513_;
goto v___jp_484_;
}
else
{
lean_object* v___x_514_; 
v___x_514_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__13, &lp_alu_Alu_instReprPole_repr___closed__13_once, _init_lp_alu_Alu_instReprPole_repr___closed__13);
v___y_485_ = v___x_514_;
goto v___jp_484_;
}
}
}
v___jp_449_:
{
lean_object* v___x_451_; lean_object* v___x_452_; uint8_t v___x_453_; lean_object* v___x_454_; lean_object* v___x_455_; 
v___x_451_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__1));
lean_inc(v___y_450_);
v___x_452_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_452_, 0, v___y_450_);
lean_ctor_set(v___x_452_, 1, v___x_451_);
v___x_453_ = 0;
v___x_454_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_454_, 0, v___x_452_);
lean_ctor_set_uint8(v___x_454_, sizeof(void*)*1, v___x_453_);
v___x_455_ = l_Repr_addAppParen(v___x_454_, v_prec_448_);
return v___x_455_;
}
v___jp_456_:
{
lean_object* v___x_458_; lean_object* v___x_459_; uint8_t v___x_460_; lean_object* v___x_461_; lean_object* v___x_462_; 
v___x_458_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__3));
lean_inc(v___y_457_);
v___x_459_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_459_, 0, v___y_457_);
lean_ctor_set(v___x_459_, 1, v___x_458_);
v___x_460_ = 0;
v___x_461_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_461_, 0, v___x_459_);
lean_ctor_set_uint8(v___x_461_, sizeof(void*)*1, v___x_460_);
v___x_462_ = l_Repr_addAppParen(v___x_461_, v_prec_448_);
return v___x_462_;
}
v___jp_463_:
{
lean_object* v___x_465_; lean_object* v___x_466_; uint8_t v___x_467_; lean_object* v___x_468_; lean_object* v___x_469_; 
v___x_465_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__5));
lean_inc(v___y_464_);
v___x_466_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_466_, 0, v___y_464_);
lean_ctor_set(v___x_466_, 1, v___x_465_);
v___x_467_ = 0;
v___x_468_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_468_, 0, v___x_466_);
lean_ctor_set_uint8(v___x_468_, sizeof(void*)*1, v___x_467_);
v___x_469_ = l_Repr_addAppParen(v___x_468_, v_prec_448_);
return v___x_469_;
}
v___jp_470_:
{
lean_object* v___x_472_; lean_object* v___x_473_; uint8_t v___x_474_; lean_object* v___x_475_; lean_object* v___x_476_; 
v___x_472_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__7));
lean_inc(v___y_471_);
v___x_473_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_473_, 0, v___y_471_);
lean_ctor_set(v___x_473_, 1, v___x_472_);
v___x_474_ = 0;
v___x_475_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_475_, 0, v___x_473_);
lean_ctor_set_uint8(v___x_475_, sizeof(void*)*1, v___x_474_);
v___x_476_ = l_Repr_addAppParen(v___x_475_, v_prec_448_);
return v___x_476_;
}
v___jp_477_:
{
lean_object* v___x_479_; lean_object* v___x_480_; uint8_t v___x_481_; lean_object* v___x_482_; lean_object* v___x_483_; 
v___x_479_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__9));
lean_inc(v___y_478_);
v___x_480_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_480_, 0, v___y_478_);
lean_ctor_set(v___x_480_, 1, v___x_479_);
v___x_481_ = 0;
v___x_482_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_482_, 0, v___x_480_);
lean_ctor_set_uint8(v___x_482_, sizeof(void*)*1, v___x_481_);
v___x_483_ = l_Repr_addAppParen(v___x_482_, v_prec_448_);
return v___x_483_;
}
v___jp_484_:
{
lean_object* v___x_486_; lean_object* v___x_487_; uint8_t v___x_488_; lean_object* v___x_489_; lean_object* v___x_490_; 
v___x_486_ = ((lean_object*)(lp_alu_Alu_instReprPole_repr___closed__11));
lean_inc(v___y_485_);
v___x_487_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_487_, 0, v___y_485_);
lean_ctor_set(v___x_487_, 1, v___x_486_);
v___x_488_ = 0;
v___x_489_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_489_, 0, v___x_487_);
lean_ctor_set_uint8(v___x_489_, sizeof(void*)*1, v___x_488_);
v___x_490_ = l_Repr_addAppParen(v___x_489_, v_prec_448_);
return v___x_490_;
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_instReprPole_repr___boxed(lean_object* v_x_515_, lean_object* v_prec_516_){
_start:
{
uint8_t v_x_345__boxed_517_; lean_object* v_res_518_; 
v_x_345__boxed_517_ = lean_unbox(v_x_515_);
v_res_518_ = lp_alu_Alu_instReprPole_repr(v_x_345__boxed_517_, v_prec_516_);
lean_dec(v_prec_516_);
return v_res_518_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__0(void){
_start:
{
lean_object* v___x_546_; lean_object* v___x_547_; lean_object* v___x_548_; 
v___x_546_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_547_ = lp_alu_Alu_ONE;
v___x_548_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_548_, 0, v___x_547_);
lean_ctor_set(v___x_548_, 1, v___x_546_);
lean_ctor_set(v___x_548_, 2, v___x_546_);
return v___x_548_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__1(void){
_start:
{
lean_object* v___x_549_; lean_object* v___x_550_; lean_object* v___x_551_; 
v___x_549_ = lp_alu_Alu_ONE;
v___x_550_ = lean_unsigned_to_nat(16u);
v___x_551_ = l_BitVec_neg(v___x_550_, v___x_549_);
return v___x_551_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__2(void){
_start:
{
lean_object* v___x_552_; lean_object* v___x_553_; lean_object* v___x_554_; 
v___x_552_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_553_ = lean_obj_once(&lp_alu_Alu_enc___closed__1, &lp_alu_Alu_enc___closed__1_once, _init_lp_alu_Alu_enc___closed__1);
v___x_554_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_554_, 0, v___x_553_);
lean_ctor_set(v___x_554_, 1, v___x_552_);
lean_ctor_set(v___x_554_, 2, v___x_552_);
return v___x_554_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__3(void){
_start:
{
lean_object* v___x_555_; lean_object* v___x_556_; lean_object* v___x_557_; 
v___x_555_ = lp_alu_Alu_ONE;
v___x_556_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_557_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_557_, 0, v___x_556_);
lean_ctor_set(v___x_557_, 1, v___x_555_);
lean_ctor_set(v___x_557_, 2, v___x_556_);
return v___x_557_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__4(void){
_start:
{
lean_object* v___x_558_; lean_object* v___x_559_; lean_object* v___x_560_; 
v___x_558_ = lean_obj_once(&lp_alu_Alu_enc___closed__1, &lp_alu_Alu_enc___closed__1_once, _init_lp_alu_Alu_enc___closed__1);
v___x_559_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_560_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_560_, 0, v___x_559_);
lean_ctor_set(v___x_560_, 1, v___x_558_);
lean_ctor_set(v___x_560_, 2, v___x_559_);
return v___x_560_;
}
}
static lean_object* _init_lp_alu_Alu_enc___closed__5(void){
_start:
{
lean_object* v___x_561_; lean_object* v___x_562_; lean_object* v___x_563_; 
v___x_561_ = lean_obj_once(&lp_alu_Alu_enc___closed__1, &lp_alu_Alu_enc___closed__1_once, _init_lp_alu_Alu_enc___closed__1);
v___x_562_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_563_ = lean_alloc_ctor(0, 3, 0);
lean_ctor_set(v___x_563_, 0, v___x_562_);
lean_ctor_set(v___x_563_, 1, v___x_562_);
lean_ctor_set(v___x_563_, 2, v___x_561_);
return v___x_563_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_enc(uint8_t v_x_564_){
_start:
{
switch(v_x_564_)
{
case 0:
{
lean_object* v___x_565_; 
v___x_565_ = lean_obj_once(&lp_alu_Alu_enc___closed__0, &lp_alu_Alu_enc___closed__0_once, _init_lp_alu_Alu_enc___closed__0);
return v___x_565_;
}
case 1:
{
lean_object* v___x_566_; 
v___x_566_ = lean_obj_once(&lp_alu_Alu_enc___closed__2, &lp_alu_Alu_enc___closed__2_once, _init_lp_alu_Alu_enc___closed__2);
return v___x_566_;
}
case 2:
{
lean_object* v___x_567_; 
v___x_567_ = lean_obj_once(&lp_alu_Alu_enc___closed__3, &lp_alu_Alu_enc___closed__3_once, _init_lp_alu_Alu_enc___closed__3);
return v___x_567_;
}
case 3:
{
lean_object* v___x_568_; 
v___x_568_ = lean_obj_once(&lp_alu_Alu_enc___closed__4, &lp_alu_Alu_enc___closed__4_once, _init_lp_alu_Alu_enc___closed__4);
return v___x_568_;
}
case 4:
{
lean_object* v___x_569_; 
v___x_569_ = lean_obj_once(&lp_alu_Alu_init___closed__1, &lp_alu_Alu_init___closed__1_once, _init_lp_alu_Alu_init___closed__1);
return v___x_569_;
}
default: 
{
lean_object* v___x_570_; 
v___x_570_ = lean_obj_once(&lp_alu_Alu_enc___closed__5, &lp_alu_Alu_enc___closed__5_once, _init_lp_alu_Alu_enc___closed__5);
return v___x_570_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_enc___boxed(lean_object* v_x_571_){
_start:
{
uint8_t v_x_222__boxed_572_; lean_object* v_res_573_; 
v_x_222__boxed_572_ = lean_unbox(v_x_571_);
v_res_573_ = lp_alu_Alu_enc(v_x_222__boxed_572_);
return v_res_573_;
}
}
LEAN_EXPORT uint8_t lp_alu_List_any___at___00Alu_isPole_spec__0(lean_object* v_v_574_, lean_object* v_x_575_){
_start:
{
if (lean_obj_tag(v_x_575_) == 0)
{
uint8_t v___x_576_; 
v___x_576_ = 0;
return v___x_576_;
}
else
{
lean_object* v_head_577_; lean_object* v_tail_578_; uint8_t v___x_579_; lean_object* v___x_580_; uint8_t v___x_581_; 
v_head_577_ = lean_ctor_get(v_x_575_, 0);
v_tail_578_ = lean_ctor_get(v_x_575_, 1);
v___x_579_ = lean_unbox(v_head_577_);
v___x_580_ = lp_alu_Alu_enc(v___x_579_);
v___x_581_ = lp_alu_Alu_instBEqV_beq(v___x_580_, v_v_574_);
lean_dec_ref(v___x_580_);
if (v___x_581_ == 0)
{
v_x_575_ = v_tail_578_;
goto _start;
}
else
{
return v___x_581_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_List_any___at___00Alu_isPole_spec__0___boxed(lean_object* v_v_583_, lean_object* v_x_584_){
_start:
{
uint8_t v_res_585_; lean_object* v_r_586_; 
v_res_585_ = lp_alu_List_any___at___00Alu_isPole_spec__0(v_v_583_, v_x_584_);
lean_dec(v_x_584_);
lean_dec_ref(v_v_583_);
v_r_586_ = lean_box(v_res_585_);
return v_r_586_;
}
}
LEAN_EXPORT uint8_t lp_alu_Alu_isPole(lean_object* v_v_587_){
_start:
{
lean_object* v___x_588_; uint8_t v___x_589_; 
v___x_588_ = ((lean_object*)(lp_alu_Alu_poles));
v___x_589_ = lp_alu_List_any___at___00Alu_isPole_spec__0(v_v_587_, v___x_588_);
return v___x_589_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_isPole___boxed(lean_object* v_v_590_){
_start:
{
uint8_t v_res_591_; lean_object* v_r_592_; 
v_res_591_ = lp_alu_Alu_isPole(v_v_590_);
lean_dec_ref(v_v_590_);
v_r_592_ = lean_box(v_res_591_);
return v_r_592_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_find_x3f___at___00Alu_dec_spec__0(lean_object* v_v_593_, lean_object* v_x_594_){
_start:
{
if (lean_obj_tag(v_x_594_) == 0)
{
lean_object* v___x_595_; 
v___x_595_ = lean_box(0);
return v___x_595_;
}
else
{
lean_object* v_head_596_; lean_object* v_tail_597_; uint8_t v___x_598_; lean_object* v___x_599_; uint8_t v___x_600_; 
v_head_596_ = lean_ctor_get(v_x_594_, 0);
v_tail_597_ = lean_ctor_get(v_x_594_, 1);
v___x_598_ = lean_unbox(v_head_596_);
v___x_599_ = lp_alu_Alu_enc(v___x_598_);
v___x_600_ = lp_alu_Alu_instBEqV_beq(v___x_599_, v_v_593_);
lean_dec_ref(v___x_599_);
if (v___x_600_ == 0)
{
v_x_594_ = v_tail_597_;
goto _start;
}
else
{
lean_object* v___x_602_; 
lean_inc(v_head_596_);
v___x_602_ = lean_alloc_ctor(1, 1, 0);
lean_ctor_set(v___x_602_, 0, v_head_596_);
return v___x_602_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_List_find_x3f___at___00Alu_dec_spec__0___boxed(lean_object* v_v_603_, lean_object* v_x_604_){
_start:
{
lean_object* v_res_605_; 
v_res_605_ = lp_alu_List_find_x3f___at___00Alu_dec_spec__0(v_v_603_, v_x_604_);
lean_dec(v_x_604_);
lean_dec_ref(v_v_603_);
return v_res_605_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_dec(lean_object* v_v_606_){
_start:
{
lean_object* v___x_607_; lean_object* v___x_608_; 
v___x_607_ = ((lean_object*)(lp_alu_Alu_poles));
v___x_608_ = lp_alu_List_find_x3f___at___00Alu_dec_spec__0(v_v_606_, v___x_607_);
return v___x_608_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_dec___boxed(lean_object* v_v_609_){
_start:
{
lean_object* v_res_610_; 
v_res_610_ = lp_alu_Alu_dec(v_v_609_);
lean_dec_ref(v_v_609_);
return v_res_610_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__0(void){
_start:
{
lean_object* v___x_611_; lean_object* v___x_612_; lean_object* v___x_613_; 
v___x_611_ = lean_box(0);
v___x_612_ = lp_alu_Alu_opS;
v___x_613_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_613_, 0, v___x_612_);
lean_ctor_set(v___x_613_, 1, v___x_611_);
return v___x_613_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__1(void){
_start:
{
lean_object* v___x_614_; lean_object* v___x_615_; lean_object* v___x_616_; 
v___x_614_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__0, &lp_alu_Alu_cliffordOps___closed__0_once, _init_lp_alu_Alu_cliffordOps___closed__0);
v___x_615_ = lp_alu_Alu_opH;
v___x_616_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_616_, 0, v___x_615_);
lean_ctor_set(v___x_616_, 1, v___x_614_);
return v___x_616_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__2(void){
_start:
{
lean_object* v___x_617_; lean_object* v___x_618_; lean_object* v___x_619_; 
v___x_617_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__1, &lp_alu_Alu_cliffordOps___closed__1_once, _init_lp_alu_Alu_cliffordOps___closed__1);
v___x_618_ = lp_alu_Alu_opZ;
v___x_619_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_619_, 0, v___x_618_);
lean_ctor_set(v___x_619_, 1, v___x_617_);
return v___x_619_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__3(void){
_start:
{
lean_object* v___x_620_; lean_object* v___x_621_; lean_object* v___x_622_; 
v___x_620_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__2, &lp_alu_Alu_cliffordOps___closed__2_once, _init_lp_alu_Alu_cliffordOps___closed__2);
v___x_621_ = lp_alu_Alu_opY;
v___x_622_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_622_, 0, v___x_621_);
lean_ctor_set(v___x_622_, 1, v___x_620_);
return v___x_622_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__4(void){
_start:
{
lean_object* v___x_623_; lean_object* v___x_624_; lean_object* v___x_625_; 
v___x_623_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__3, &lp_alu_Alu_cliffordOps___closed__3_once, _init_lp_alu_Alu_cliffordOps___closed__3);
v___x_624_ = lp_alu_Alu_opX;
v___x_625_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_625_, 0, v___x_624_);
lean_ctor_set(v___x_625_, 1, v___x_623_);
return v___x_625_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps___closed__5(void){
_start:
{
lean_object* v___x_626_; lean_object* v___x_627_; lean_object* v___x_628_; 
v___x_626_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__4, &lp_alu_Alu_cliffordOps___closed__4_once, _init_lp_alu_Alu_cliffordOps___closed__4);
v___x_627_ = lp_alu_Alu_opI;
v___x_628_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_628_, 0, v___x_627_);
lean_ctor_set(v___x_628_, 1, v___x_626_);
return v___x_628_;
}
}
static lean_object* _init_lp_alu_Alu_cliffordOps(void){
_start:
{
lean_object* v___x_629_; 
v___x_629_ = lean_obj_once(&lp_alu_Alu_cliffordOps___closed__5, &lp_alu_Alu_cliffordOps___closed__5_once, _init_lp_alu_Alu_cliffordOps___closed__5);
return v___x_629_;
}
}
static lean_object* _init_lp_alu_Alu_tFloor___closed__0(void){
_start:
{
lean_object* v___x_630_; lean_object* v___x_631_; lean_object* v___x_632_; 
v___x_630_ = lean_unsigned_to_nat(14u);
v___x_631_ = lean_obj_once(&lp_alu_Alu_instReprPole_repr___closed__12, &lp_alu_Alu_instReprPole_repr___closed__12_once, _init_lp_alu_Alu_instReprPole_repr___closed__12);
v___x_632_ = l_Int_pow(v___x_631_, v___x_630_);
return v___x_632_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tFloor(lean_object* v_d_633_){
_start:
{
lean_object* v___x_634_; lean_object* v___x_635_; lean_object* v___x_636_; lean_object* v___x_637_; 
v___x_634_ = lp_alu_Alu_C;
v___x_635_ = lean_int_mul(v___x_634_, v_d_633_);
v___x_636_ = lean_obj_once(&lp_alu_Alu_tFloor___closed__0, &lp_alu_Alu_tFloor___closed__0_once, _init_lp_alu_Alu_tFloor___closed__0);
v___x_637_ = lean_int_ediv(v___x_635_, v___x_636_);
lean_dec(v___x_635_);
return v___x_637_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tFloor___boxed(lean_object* v_d_638_){
_start:
{
lean_object* v_res_639_; 
v_res_639_ = lp_alu_Alu_tFloor(v_d_638_);
lean_dec(v_d_638_);
return v_res_639_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg___lam__0(lean_object* v_v_640_){
_start:
{
lean_object* v___x_641_; lean_object* v___x_642_; lean_object* v___x_643_; 
v___x_641_ = lean_unsigned_to_nat(32u);
v___x_642_ = lean_unsigned_to_nat(16u);
v___x_643_ = l_BitVec_extractLsb_x27___redArg(v___x_641_, v___x_642_, v_v_640_);
return v___x_643_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg___lam__0___boxed(lean_object* v_v_644_){
_start:
{
lean_object* v_res_645_; 
v_res_645_ = lp_alu_Alu_sx___redArg___lam__0(v_v_644_);
lean_dec(v_v_644_);
return v_res_645_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sx___redArg(lean_object* v_s_647_){
_start:
{
lean_object* v___f_648_; lean_object* v___f_649_; 
v___f_648_ = ((lean_object*)(lp_alu_Alu_sx___redArg___closed__0));
v___f_649_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_649_, 0, v_s_647_);
lean_closure_set(v___f_649_, 1, v___f_648_);
return v___f_649_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sx(lean_object* v_dom_650_, lean_object* v_s_651_){
_start:
{
lean_object* v___x_652_; 
v___x_652_ = lp_alu_Alu_sx___redArg(v_s_651_);
return v___x_652_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sx___boxed(lean_object* v_dom_653_, lean_object* v_s_654_){
_start:
{
lean_object* v_res_655_; 
v_res_655_ = lp_alu_Alu_sx(v_dom_653_, v_s_654_);
lean_dec_ref(v_dom_653_);
return v_res_655_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg___lam__0(lean_object* v_v_656_){
_start:
{
lean_object* v___x_657_; lean_object* v___x_658_; 
v___x_657_ = lean_unsigned_to_nat(16u);
v___x_658_ = l_BitVec_extractLsb_x27___redArg(v___x_657_, v___x_657_, v_v_656_);
return v___x_658_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg___lam__0___boxed(lean_object* v_v_659_){
_start:
{
lean_object* v_res_660_; 
v_res_660_ = lp_alu_Alu_sy___redArg___lam__0(v_v_659_);
lean_dec(v_v_659_);
return v_res_660_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sy___redArg(lean_object* v_s_662_){
_start:
{
lean_object* v___f_663_; lean_object* v___f_664_; 
v___f_663_ = ((lean_object*)(lp_alu_Alu_sy___redArg___closed__0));
v___f_664_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_664_, 0, v_s_662_);
lean_closure_set(v___f_664_, 1, v___f_663_);
return v___f_664_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sy(lean_object* v_dom_665_, lean_object* v_s_666_){
_start:
{
lean_object* v___x_667_; 
v___x_667_ = lp_alu_Alu_sy___redArg(v_s_666_);
return v___x_667_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sy___boxed(lean_object* v_dom_668_, lean_object* v_s_669_){
_start:
{
lean_object* v_res_670_; 
v_res_670_ = lp_alu_Alu_sy(v_dom_668_, v_s_669_);
lean_dec_ref(v_dom_668_);
return v_res_670_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg___lam__0(lean_object* v_v_671_){
_start:
{
lean_object* v___x_672_; lean_object* v___x_673_; lean_object* v___x_674_; 
v___x_672_ = lean_unsigned_to_nat(0u);
v___x_673_ = lean_unsigned_to_nat(16u);
v___x_674_ = l_BitVec_extractLsb_x27___redArg(v___x_672_, v___x_673_, v_v_671_);
return v___x_674_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg___lam__0___boxed(lean_object* v_v_675_){
_start:
{
lean_object* v_res_676_; 
v_res_676_ = lp_alu_Alu_sz___redArg___lam__0(v_v_675_);
lean_dec(v_v_675_);
return v_res_676_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sz___redArg(lean_object* v_s_678_){
_start:
{
lean_object* v___f_679_; lean_object* v___f_680_; 
v___f_679_ = ((lean_object*)(lp_alu_Alu_sz___redArg___closed__0));
v___f_680_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_680_, 0, v_s_678_);
lean_closure_set(v___f_680_, 1, v___f_679_);
return v___f_680_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sz(lean_object* v_dom_681_, lean_object* v_s_682_){
_start:
{
lean_object* v___x_683_; 
v___x_683_ = lp_alu_Alu_sz___redArg(v_s_682_);
return v___x_683_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sz___boxed(lean_object* v_dom_684_, lean_object* v_s_685_){
_start:
{
lean_object* v_res_686_; 
v_res_686_ = lp_alu_Alu_sz(v_dom_684_, v_s_685_);
lean_dec_ref(v_dom_684_);
return v_res_686_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg___lam__0(lean_object* v_v_687_){
_start:
{
lean_object* v___x_688_; lean_object* v___x_689_; 
v___x_688_ = lean_unsigned_to_nat(16u);
v___x_689_ = l_BitVec_neg(v___x_688_, v_v_687_);
return v___x_689_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg___lam__0___boxed(lean_object* v_v_690_){
_start:
{
lean_object* v_res_691_; 
v_res_691_ = lp_alu_Alu_neg16___redArg___lam__0(v_v_690_);
lean_dec(v_v_690_);
return v_res_691_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___redArg(lean_object* v_s_693_){
_start:
{
lean_object* v___f_694_; lean_object* v___f_695_; 
v___f_694_ = ((lean_object*)(lp_alu_Alu_neg16___redArg___closed__0));
v___f_695_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_695_, 0, v_s_693_);
lean_closure_set(v___f_695_, 1, v___f_694_);
return v___f_695_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_neg16(lean_object* v_dom_696_, lean_object* v_s_697_){
_start:
{
lean_object* v___x_698_; 
v___x_698_ = lp_alu_Alu_neg16___redArg(v_s_697_);
return v___x_698_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_neg16___boxed(lean_object* v_dom_699_, lean_object* v_s_700_){
_start:
{
lean_object* v_res_701_; 
v_res_701_ = lp_alu_Alu_neg16(v_dom_699_, v_s_700_);
lean_dec_ref(v_dom_699_);
return v_res_701_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___redArg___lam__0(lean_object* v_v_702_){
_start:
{
lean_object* v___x_703_; lean_object* v___x_704_; lean_object* v___x_705_; 
v___x_703_ = lean_unsigned_to_nat(16u);
v___x_704_ = lean_unsigned_to_nat(32u);
v___x_705_ = l_BitVec_signExtend(v___x_703_, v___x_704_, v_v_702_);
return v___x_705_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___redArg(lean_object* v_s_707_){
_start:
{
lean_object* v___f_708_; lean_object* v___f_709_; 
v___f_708_ = ((lean_object*)(lp_alu_Alu_sext32___redArg___closed__0));
v___f_709_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_709_, 0, v_s_707_);
lean_closure_set(v___f_709_, 1, v___f_708_);
return v___f_709_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sext32(lean_object* v_dom_710_, lean_object* v_s_711_){
_start:
{
lean_object* v___x_712_; 
v___x_712_ = lp_alu_Alu_sext32___redArg(v_s_711_);
return v___x_712_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_sext32___boxed(lean_object* v_dom_713_, lean_object* v_s_714_){
_start:
{
lean_object* v_res_715_; 
v_res_715_ = lp_alu_Alu_sext32(v_dom_713_, v_s_714_);
lean_dec_ref(v_dom_713_);
return v_res_715_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__1(lean_object* v___x_716_, lean_object* v_x1_717_, lean_object* v_x2_718_){
_start:
{
lean_object* v___x_719_; 
v___x_719_ = l_BitVec_mul(v___x_716_, v_x1_717_, v_x2_718_);
return v___x_719_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__1___boxed(lean_object* v___x_720_, lean_object* v_x1_721_, lean_object* v_x2_722_){
_start:
{
lean_object* v_res_723_; 
v_res_723_ = lp_alu_Alu_scaleHw___redArg___lam__1(v___x_720_, v_x1_721_, v_x2_722_);
lean_dec(v_x2_722_);
lean_dec(v_x1_721_);
lean_dec(v___x_720_);
return v_res_723_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__0(lean_object* v___x_724_, lean_object* v_v_725_){
_start:
{
lean_object* v___x_726_; lean_object* v___x_727_; 
v___x_726_ = lean_unsigned_to_nat(14u);
v___x_727_ = l_BitVec_sshiftRight(v___x_724_, v_v_725_, v___x_726_);
return v___x_727_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__0___boxed(lean_object* v___x_728_, lean_object* v_v_729_){
_start:
{
lean_object* v_res_730_; 
v_res_730_ = lp_alu_Alu_scaleHw___redArg___lam__0(v___x_728_, v_v_729_);
lean_dec(v___x_728_);
return v_res_730_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__2(lean_object* v___x_731_, lean_object* v_x_732_, lean_object* v___y_733_){
_start:
{
lean_inc(v___x_731_);
return v___x_731_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg___lam__2___boxed(lean_object* v___x_734_, lean_object* v_x_735_, lean_object* v___y_736_){
_start:
{
lean_object* v_res_737_; 
v_res_737_ = lp_alu_Alu_scaleHw___redArg___lam__2(v___x_734_, v_x_735_, v___y_736_);
lean_dec(v___y_736_);
lean_dec(v___x_734_);
return v_res_737_;
}
}
static lean_object* _init_lp_alu_Alu_scaleHw___redArg___closed__2(void){
_start:
{
lean_object* v___x_742_; lean_object* v___f_743_; 
v___x_742_ = lean_obj_once(&lp_alu_Alu_tRot___closed__0, &lp_alu_Alu_tRot___closed__0_once, _init_lp_alu_Alu_tRot___closed__0);
v___f_743_ = lean_alloc_closure((void*)(lp_alu_Alu_scaleHw___redArg___lam__2___boxed), 3, 1);
lean_closure_set(v___f_743_, 0, v___x_742_);
return v___f_743_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___redArg(lean_object* v_d_744_){
_start:
{
lean_object* v___f_745_; lean_object* v___f_746_; lean_object* v___f_747_; lean_object* v___f_748_; lean_object* v___f_749_; lean_object* v_prod_750_; lean_object* v_shifted_751_; lean_object* v___f_752_; 
v___f_745_ = ((lean_object*)(lp_alu_Alu_sz___redArg___closed__0));
v___f_746_ = ((lean_object*)(lp_alu_Alu_scaleHw___redArg___closed__0));
v___f_747_ = ((lean_object*)(lp_alu_Alu_scaleHw___redArg___closed__1));
v___f_748_ = lean_obj_once(&lp_alu_Alu_scaleHw___redArg___closed__2, &lp_alu_Alu_scaleHw___redArg___closed__2_once, _init_lp_alu_Alu_scaleHw___redArg___closed__2);
v___f_749_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_749_, 0, v_d_744_);
lean_closure_set(v___f_749_, 1, v___f_746_);
v_prod_750_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_749_, v___f_748_);
v_shifted_751_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v_shifted_751_, 0, v_prod_750_);
lean_closure_set(v_shifted_751_, 1, v___f_747_);
v___f_752_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_752_, 0, v_shifted_751_);
lean_closure_set(v___f_752_, 1, v___f_745_);
return v___f_752_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw(lean_object* v_dom_753_, lean_object* v_d_754_){
_start:
{
lean_object* v___x_755_; 
v___x_755_ = lp_alu_Alu_scaleHw___redArg(v_d_754_);
return v___x_755_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_scaleHw___boxed(lean_object* v_dom_756_, lean_object* v_d_757_){
_start:
{
lean_object* v_res_758_; 
v_res_758_ = lp_alu_Alu_scaleHw(v_dom_756_, v_d_757_);
lean_dec_ref(v_dom_756_);
return v_res_758_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__0(lean_object* v_b_759_, lean_object* v_x_760_, lean_object* v___y_761_){
_start:
{
lean_object* v___x_32__overap_762_; lean_object* v___x_763_; 
v___x_32__overap_762_ = lp_alu_Alu_sext32___redArg(v_b_759_);
v___x_763_ = lean_apply_1(v___x_32__overap_762_, v___y_761_);
return v___x_763_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__1(lean_object* v___x_764_, lean_object* v_x1_765_, lean_object* v_x2_766_){
_start:
{
lean_object* v___x_767_; 
v___x_767_ = l_BitVec_sub(v___x_764_, v_x1_765_, v_x2_766_);
return v___x_767_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg___lam__1___boxed(lean_object* v___x_768_, lean_object* v_x1_769_, lean_object* v_x2_770_){
_start:
{
lean_object* v_res_771_; 
v_res_771_ = lp_alu_Alu_tRotSub___redArg___lam__1(v___x_768_, v_x1_769_, v_x2_770_);
lean_dec(v_x2_770_);
lean_dec(v_x1_769_);
lean_dec(v___x_768_);
return v_res_771_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___redArg(lean_object* v_a_774_, lean_object* v_b_775_){
_start:
{
lean_object* v___f_776_; lean_object* v___f_777_; lean_object* v___x_778_; lean_object* v___f_779_; lean_object* v___x_780_; lean_object* v___x_781_; 
v___f_776_ = lean_alloc_closure((void*)(lp_alu_Alu_tRotSub___redArg___lam__0), 3, 1);
lean_closure_set(v___f_776_, 0, v_b_775_);
v___f_777_ = ((lean_object*)(lp_alu_Alu_tRotSub___redArg___closed__0));
v___x_778_ = lp_alu_Alu_sext32___redArg(v_a_774_);
v___f_779_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_779_, 0, v___x_778_);
lean_closure_set(v___f_779_, 1, v___f_777_);
v___x_780_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_779_, v___f_776_);
v___x_781_ = lp_alu_Alu_scaleHw___redArg(v___x_780_);
return v___x_781_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub(lean_object* v_dom_782_, lean_object* v_a_783_, lean_object* v_b_784_){
_start:
{
lean_object* v___x_785_; 
v___x_785_ = lp_alu_Alu_tRotSub___redArg(v_a_783_, v_b_784_);
return v___x_785_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotSub___boxed(lean_object* v_dom_786_, lean_object* v_a_787_, lean_object* v_b_788_){
_start:
{
lean_object* v_res_789_; 
v_res_789_ = lp_alu_Alu_tRotSub(v_dom_786_, v_a_787_, v_b_788_);
lean_dec_ref(v_dom_786_);
return v_res_789_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg___lam__1(lean_object* v___x_790_, lean_object* v_x1_791_, lean_object* v_x2_792_){
_start:
{
lean_object* v___x_793_; 
v___x_793_ = l_BitVec_add(v___x_790_, v_x1_791_, v_x2_792_);
return v___x_793_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg___lam__1___boxed(lean_object* v___x_794_, lean_object* v_x1_795_, lean_object* v_x2_796_){
_start:
{
lean_object* v_res_797_; 
v_res_797_ = lp_alu_Alu_tRotAdd___redArg___lam__1(v___x_794_, v_x1_795_, v_x2_796_);
lean_dec(v_x2_796_);
lean_dec(v_x1_795_);
lean_dec(v___x_794_);
return v_res_797_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___redArg(lean_object* v_a_800_, lean_object* v_b_801_){
_start:
{
lean_object* v___f_802_; lean_object* v___f_803_; lean_object* v___x_804_; lean_object* v___f_805_; lean_object* v___x_806_; lean_object* v___x_807_; 
v___f_802_ = lean_alloc_closure((void*)(lp_alu_Alu_tRotSub___redArg___lam__0), 3, 1);
lean_closure_set(v___f_802_, 0, v_b_801_);
v___f_803_ = ((lean_object*)(lp_alu_Alu_tRotAdd___redArg___closed__0));
v___x_804_ = lp_alu_Alu_sext32___redArg(v_a_800_);
v___f_805_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_805_, 0, v___x_804_);
lean_closure_set(v___f_805_, 1, v___f_803_);
v___x_806_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_805_, v___f_802_);
v___x_807_ = lp_alu_Alu_scaleHw___redArg(v___x_806_);
return v___x_807_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd(lean_object* v_dom_808_, lean_object* v_a_809_, lean_object* v_b_810_){
_start:
{
lean_object* v___x_811_; 
v___x_811_ = lp_alu_Alu_tRotAdd___redArg(v_a_809_, v_b_810_);
return v___x_811_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_tRotAdd___boxed(lean_object* v_dom_812_, lean_object* v_a_813_, lean_object* v_b_814_){
_start:
{
lean_object* v_res_815_; 
v_res_815_ = lp_alu_Alu_tRotAdd(v_dom_812_, v_a_813_, v_b_814_);
lean_dec_ref(v_dom_812_);
return v_res_815_;
}
}
static lean_object* _init_lp_alu_Alu_initPacked___closed__0(void){
_start:
{
lean_object* v___x_816_; lean_object* v___x_817_; lean_object* v___x_818_; 
v___x_816_ = lean_obj_once(&lp_alu_Alu_init___closed__0, &lp_alu_Alu_init___closed__0_once, _init_lp_alu_Alu_init___closed__0);
v___x_817_ = lean_unsigned_to_nat(16u);
v___x_818_ = l_BitVec_append___redArg(v___x_817_, v___x_816_, v___x_816_);
return v___x_818_;
}
}
static lean_object* _init_lp_alu_Alu_initPacked___closed__1(void){
_start:
{
lean_object* v___x_819_; lean_object* v___x_820_; lean_object* v___x_821_; lean_object* v___x_822_; 
v___x_819_ = lp_alu_Alu_ONE;
v___x_820_ = lean_obj_once(&lp_alu_Alu_initPacked___closed__0, &lp_alu_Alu_initPacked___closed__0_once, _init_lp_alu_Alu_initPacked___closed__0);
v___x_821_ = lean_unsigned_to_nat(16u);
v___x_822_ = l_BitVec_append___redArg(v___x_821_, v___x_820_, v___x_819_);
return v___x_822_;
}
}
static lean_object* _init_lp_alu_Alu_initPacked(void){
_start:
{
lean_object* v___x_823_; 
v___x_823_ = lean_obj_once(&lp_alu_Alu_initPacked___closed__1, &lp_alu_Alu_initPacked___closed__1_once, _init_lp_alu_Alu_initPacked___closed__1);
return v___x_823_;
}
}
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___lam__0(lean_object* v_b_824_, lean_object* v_x_825_, lean_object* v___y_826_){
_start:
{
lean_object* v___x_827_; 
v___x_827_ = lean_apply_1(v_b_824_, v___y_826_);
return v___x_827_;
}
}
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(lean_object* v_a_829_, lean_object* v_b_830_){
_start:
{
lean_object* v___f_831_; lean_object* v___f_832_; lean_object* v___f_833_; lean_object* v___x_834_; 
v___f_831_ = ((lean_object*)(lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___closed__0));
v___f_832_ = lean_alloc_closure((void*)(lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg___lam__0), 3, 1);
lean_closure_set(v___f_832_, 0, v_b_830_);
v___f_833_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_833_, 0, v_a_829_);
lean_closure_set(v___f_833_, 1, v___f_831_);
v___x_834_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_833_, v___f_832_);
return v___x_834_;
}
}
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0(lean_object* v_dom_835_, lean_object* v_a_836_, lean_object* v_b_837_){
_start:
{
lean_object* v___x_838_; 
v___x_838_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_a_836_, v_b_837_);
return v___x_838_;
}
}
LEAN_EXPORT lean_object* lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___boxed(lean_object* v_dom_839_, lean_object* v_a_840_, lean_object* v_b_841_){
_start:
{
lean_object* v_res_842_; 
v_res_842_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0(v_dom_839_, v_a_840_, v_b_841_);
lean_dec_ref(v_dom_839_);
return v_res_842_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__0(lean_object* v_isX_843_, lean_object* v___f_844_, lean_object* v___x_845_, lean_object* v_x_846_, lean_object* v___y_847_){
_start:
{
lean_object* v___x_848_; 
v___x_848_ = lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0(v_isX_843_, v___f_844_, v___x_845_, v___y_847_);
return v___x_848_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__2(lean_object* v___x_849_, lean_object* v_x1_850_, lean_object* v_x2_851_){
_start:
{
lean_object* v___x_852_; 
v___x_852_ = l_BitVec_append___redArg(v___x_849_, v_x1_850_, v_x2_851_);
return v___x_852_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__2___boxed(lean_object* v___x_853_, lean_object* v_x1_854_, lean_object* v_x2_855_){
_start:
{
lean_object* v_res_856_; 
v_res_856_ = lp_alu_Alu_alu___lam__2(v___x_853_, v_x1_854_, v_x2_855_);
lean_dec(v_x2_855_);
lean_dec(v_x1_854_);
lean_dec(v___x_853_);
return v_res_856_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__0(void){
_start:
{
lean_object* v___x_857_; lean_object* v___f_858_; 
v___x_857_ = lp_alu_Alu_opX;
v___f_858_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_858_, 0, v___x_857_);
return v___f_858_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__1(void){
_start:
{
lean_object* v___x_859_; lean_object* v___f_860_; 
v___x_859_ = lp_alu_Alu_opY;
v___f_860_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_860_, 0, v___x_859_);
return v___f_860_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__2(void){
_start:
{
lean_object* v___x_861_; lean_object* v___f_862_; 
v___x_861_ = lp_alu_Alu_opZ;
v___f_862_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_862_, 0, v___x_861_);
return v___f_862_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__3(void){
_start:
{
lean_object* v___x_863_; lean_object* v___f_864_; 
v___x_863_ = lp_alu_Alu_opH;
v___f_864_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_864_, 0, v___x_863_);
return v___f_864_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__4(void){
_start:
{
lean_object* v___x_865_; lean_object* v___f_866_; 
v___x_865_ = lp_alu_Alu_opS;
v___f_866_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_866_, 0, v___x_865_);
return v___f_866_;
}
}
static lean_object* _init_lp_alu_Alu_alu___lam__3___closed__5(void){
_start:
{
lean_object* v___x_867_; lean_object* v___f_868_; 
v___x_867_ = lp_alu_Alu_opT;
v___f_868_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_pure___redArg___lam__0___boxed), 2, 1);
lean_closure_set(v___f_868_, 0, v___x_867_);
return v___f_868_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__3(lean_object* v_op_871_, lean_object* v_st_872_, lean_object* v___y_873_){
_start:
{
lean_object* v_x_874_; lean_object* v_y_875_; lean_object* v_z_876_; lean_object* v___f_877_; lean_object* v_isX_878_; lean_object* v___f_879_; lean_object* v_isY_880_; lean_object* v___f_881_; lean_object* v_isZ_882_; lean_object* v___f_883_; lean_object* v_isH_884_; lean_object* v___f_885_; lean_object* v_isS_886_; lean_object* v___f_887_; lean_object* v_isT_888_; lean_object* v___x_889_; lean_object* v___x_890_; lean_object* v___x_891_; lean_object* v___f_892_; lean_object* v___f_893_; lean_object* v___f_894_; lean_object* v___f_895_; lean_object* v_nx_896_; lean_object* v___x_897_; lean_object* v___f_898_; lean_object* v___f_899_; lean_object* v___f_900_; lean_object* v___f_901_; lean_object* v___f_902_; lean_object* v___x_903_; lean_object* v___f_904_; lean_object* v___f_905_; lean_object* v___f_906_; lean_object* v___x_907_; lean_object* v___f_908_; lean_object* v___f_909_; lean_object* v___x_910_; lean_object* v___f_911_; lean_object* v___x_912_; lean_object* v___x_913_; 
lean_inc_ref_n(v_st_872_, 2);
v_x_874_ = lp_alu_Alu_sx___redArg(v_st_872_);
v_y_875_ = lp_alu_Alu_sy___redArg(v_st_872_);
v_z_876_ = lp_alu_Alu_sz___redArg(v_st_872_);
v___f_877_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__0, &lp_alu_Alu_alu___lam__3___closed__0_once, _init_lp_alu_Alu_alu___lam__3___closed__0);
lean_inc_ref_n(v_op_871_, 5);
v_isX_878_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_877_);
v___f_879_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__1, &lp_alu_Alu_alu___lam__3___closed__1_once, _init_lp_alu_Alu_alu___lam__3___closed__1);
v_isY_880_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_879_);
v___f_881_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__2, &lp_alu_Alu_alu___lam__3___closed__2_once, _init_lp_alu_Alu_alu___lam__3___closed__2);
v_isZ_882_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_881_);
v___f_883_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__3, &lp_alu_Alu_alu___lam__3___closed__3_once, _init_lp_alu_Alu_alu___lam__3___closed__3);
v_isH_884_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_883_);
v___f_885_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__4, &lp_alu_Alu_alu___lam__3___closed__4_once, _init_lp_alu_Alu_alu___lam__3___closed__4);
v_isS_886_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_885_);
v___f_887_ = lean_obj_once(&lp_alu_Alu_alu___lam__3___closed__5, &lp_alu_Alu_alu___lam__3___closed__5_once, _init_lp_alu_Alu_alu___lam__3___closed__5);
v_isT_888_ = lp_alu_Sparkle_Core_Signal_Signal_beq___at___00Alu_alu_spec__0___redArg(v_op_871_, v___f_887_);
lean_inc_n(v_x_874_, 5);
v___x_889_ = lp_alu_Alu_neg16___redArg(v_x_874_);
lean_inc_n(v_y_875_, 3);
v___x_890_ = lp_alu_Alu_neg16___redArg(v_y_875_);
v___x_891_ = lp_alu_Alu_tRotSub___redArg(v_x_874_, v_y_875_);
lean_inc_ref(v_isT_888_);
v___f_892_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_892_, 0, v_isT_888_);
lean_closure_set(v___f_892_, 1, v_x_874_);
lean_closure_set(v___f_892_, 2, v___x_891_);
lean_inc_n(v___x_890_, 3);
lean_inc_ref(v_isS_886_);
v___f_893_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_893_, 0, v_isS_886_);
lean_closure_set(v___f_893_, 1, v___f_892_);
lean_closure_set(v___f_893_, 2, v___x_890_);
lean_inc_n(v_z_876_, 2);
lean_inc_ref_n(v_isH_884_, 2);
v___f_894_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_894_, 0, v_isH_884_);
lean_closure_set(v___f_894_, 1, v___f_893_);
lean_closure_set(v___f_894_, 2, v_z_876_);
lean_inc(v___x_889_);
lean_inc_ref(v_isZ_882_);
v___f_895_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_895_, 0, v_isZ_882_);
lean_closure_set(v___f_895_, 1, v___f_894_);
lean_closure_set(v___f_895_, 2, v___x_889_);
lean_inc_ref(v_isY_880_);
v_nx_896_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v_nx_896_, 0, v_isY_880_);
lean_closure_set(v_nx_896_, 1, v___f_895_);
lean_closure_set(v_nx_896_, 2, v___x_889_);
v___x_897_ = lp_alu_Alu_tRotAdd___redArg(v_x_874_, v_y_875_);
v___f_898_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_898_, 0, v_isT_888_);
lean_closure_set(v___f_898_, 1, v_y_875_);
lean_closure_set(v___f_898_, 2, v___x_897_);
v___f_899_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_899_, 0, v_isS_886_);
lean_closure_set(v___f_899_, 1, v___f_898_);
lean_closure_set(v___f_899_, 2, v_x_874_);
v___f_900_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_900_, 0, v_isH_884_);
lean_closure_set(v___f_900_, 1, v___f_899_);
lean_closure_set(v___f_900_, 2, v___x_890_);
v___f_901_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_901_, 0, v_isZ_882_);
lean_closure_set(v___f_901_, 1, v___f_900_);
lean_closure_set(v___f_901_, 2, v___x_890_);
lean_inc_ref(v_isX_878_);
v___f_902_ = lean_alloc_closure((void*)(lp_alu_Alu_alu___lam__0), 5, 3);
lean_closure_set(v___f_902_, 0, v_isX_878_);
lean_closure_set(v___f_902_, 1, v___f_901_);
lean_closure_set(v___f_902_, 2, v___x_890_);
v___x_903_ = lp_alu_Alu_neg16___redArg(v_z_876_);
v___f_904_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_904_, 0, v_isH_884_);
lean_closure_set(v___f_904_, 1, v_z_876_);
lean_closure_set(v___f_904_, 2, v_x_874_);
lean_inc(v___x_903_);
v___f_905_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_mux___redArg___lam__0), 4, 3);
lean_closure_set(v___f_905_, 0, v_isY_880_);
lean_closure_set(v___f_905_, 1, v___f_904_);
lean_closure_set(v___f_905_, 2, v___x_903_);
v___f_906_ = lean_alloc_closure((void*)(lp_alu_Alu_alu___lam__0), 5, 3);
lean_closure_set(v___f_906_, 0, v_isX_878_);
lean_closure_set(v___f_906_, 1, v___f_905_);
lean_closure_set(v___f_906_, 2, v___x_903_);
v___x_907_ = lp_alu_Alu_initPacked;
v___f_908_ = ((lean_object*)(lp_alu_Alu_alu___lam__3___closed__6));
v___f_909_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_909_, 0, v_nx_896_);
lean_closure_set(v___f_909_, 1, v___f_908_);
v___x_910_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_909_, v___f_902_);
v___f_911_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_911_, 0, v___x_910_);
lean_closure_set(v___f_911_, 1, v___f_908_);
v___x_912_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_911_, v___f_906_);
v___x_913_ = lp_sparkle_Sparkle_Core_Signal_Signal_register___redArg___lam__0(v___x_907_, v___x_912_, v___y_873_);
return v___x_913_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__3___boxed(lean_object* v_op_914_, lean_object* v_st_915_, lean_object* v___y_916_){
_start:
{
lean_object* v_res_917_; 
v_res_917_ = lp_alu_Alu_alu___lam__3(v_op_914_, v_st_915_, v___y_916_);
lean_dec(v___y_916_);
return v_res_917_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu___lam__6(lean_object* v___f_918_, lean_object* v___f_919_, lean_object* v_x_920_, lean_object* v___y_921_){
_start:
{
lean_object* v___x_297__overap_922_; lean_object* v___x_923_; 
v___x_297__overap_922_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_918_, v___f_919_);
v___x_923_ = lean_apply_1(v___x_297__overap_922_, v___y_921_);
return v___x_923_;
}
}
static lean_object* _init_lp_alu_Alu_alu___closed__1(void){
_start:
{
lean_object* v___x_926_; lean_object* v___f_927_; 
v___x_926_ = lp_alu_Alu_ONE;
v___f_927_ = lean_alloc_closure((void*)(lp_alu_Alu_scaleHw___redArg___lam__2___boxed), 3, 1);
lean_closure_set(v___f_927_, 0, v___x_926_);
return v___f_927_;
}
}
LEAN_EXPORT lean_object* lp_alu_Alu_alu(lean_object* v_dom_928_, lean_object* v_op_929_){
_start:
{
lean_object* v___f_930_; lean_object* v___x_931_; lean_object* v_st_932_; lean_object* v___f_933_; lean_object* v___f_934_; lean_object* v___x_935_; lean_object* v___f_936_; lean_object* v___f_937_; lean_object* v___f_938_; lean_object* v___f_939_; lean_object* v___x_940_; 
v___f_930_ = lean_alloc_closure((void*)(lp_alu_Alu_alu___lam__3___boxed), 3, 1);
lean_closure_set(v___f_930_, 0, v_op_929_);
v___x_931_ = lean_unsigned_to_nat(0u);
v_st_932_ = lp_sparkle___private_Sparkle_Core_Signal_0__Sparkle_Core_Signal_Signal_loopImpl___redArg(v_dom_928_, v___x_931_, v___f_930_);
v___f_933_ = ((lean_object*)(lp_alu_Alu_alu___closed__0));
v___f_934_ = ((lean_object*)(lp_alu_Alu_alu___lam__3___closed__6));
lean_inc(v_st_932_);
v___x_935_ = lp_alu_Alu_sz___redArg(v_st_932_);
v___f_936_ = lean_obj_once(&lp_alu_Alu_alu___closed__1, &lp_alu_Alu_alu___closed__1_once, _init_lp_alu_Alu_alu___closed__1);
v___f_937_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_937_, 0, v___x_935_);
lean_closure_set(v___f_937_, 1, v___f_933_);
v___f_938_ = lean_alloc_closure((void*)(lp_alu_Alu_alu___lam__6), 4, 2);
lean_closure_set(v___f_938_, 0, v___f_937_);
lean_closure_set(v___f_938_, 1, v___f_936_);
v___f_939_ = lean_alloc_closure((void*)(lp_sparkle_Sparkle_Core_Signal_Signal_map___redArg___lam__0), 3, 2);
lean_closure_set(v___f_939_, 0, v_st_932_);
lean_closure_set(v___f_939_, 1, v___f_934_);
v___x_940_ = lp_sparkle_Sparkle_Core_Signal_Signal_seq___redArg(v___f_939_, v___f_938_);
return v___x_940_;
}
}
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_sparkle_Sparkle(uint8_t builtin);
static bool _G_initialized = false;
LEAN_EXPORT lean_object* initialize_alu_Alu(uint8_t builtin) {
lean_object * res;
if (_G_initialized) return lean_io_result_mk_ok(lean_box(0));
_G_initialized = true;
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_sparkle_Sparkle(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
lp_alu_Alu_ONE = _init_lp_alu_Alu_ONE();
lean_mark_persistent(lp_alu_Alu_ONE);
lp_alu_Alu_C = _init_lp_alu_Alu_C();
lean_mark_persistent(lp_alu_Alu_C);
lp_alu_Alu_opI = _init_lp_alu_Alu_opI();
lean_mark_persistent(lp_alu_Alu_opI);
lp_alu_Alu_opX = _init_lp_alu_Alu_opX();
lean_mark_persistent(lp_alu_Alu_opX);
lp_alu_Alu_opY = _init_lp_alu_Alu_opY();
lean_mark_persistent(lp_alu_Alu_opY);
lp_alu_Alu_opZ = _init_lp_alu_Alu_opZ();
lean_mark_persistent(lp_alu_Alu_opZ);
lp_alu_Alu_opH = _init_lp_alu_Alu_opH();
lean_mark_persistent(lp_alu_Alu_opH);
lp_alu_Alu_opS = _init_lp_alu_Alu_opS();
lean_mark_persistent(lp_alu_Alu_opS);
lp_alu_Alu_opT = _init_lp_alu_Alu_opT();
lean_mark_persistent(lp_alu_Alu_opT);
lp_alu_Alu_init = _init_lp_alu_Alu_init();
lean_mark_persistent(lp_alu_Alu_init);
lp_alu_Alu_cliffordOps = _init_lp_alu_Alu_cliffordOps();
lean_mark_persistent(lp_alu_Alu_cliffordOps);
lp_alu_Alu_initPacked = _init_lp_alu_Alu_initPacked();
lean_mark_persistent(lp_alu_Alu_initPacked);
return lean_io_result_mk_ok(lean_box(0));
}
#ifdef __cplusplus
}
#endif
