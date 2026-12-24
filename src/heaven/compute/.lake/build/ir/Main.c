// Lean compiler output
// Module: Main
// Imports: public import Init public meta import Init public import Alu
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
extern lean_object* lp_alu_Alu_opZ;
extern lean_object* lp_alu_Alu_opH;
extern lean_object* lp_alu_Alu_opS;
extern lean_object* lp_alu_Alu_opX;
lean_object* l_List_appendTR___redArg(lean_object*, lean_object*);
extern lean_object* lp_alu_Alu_init;
lean_object* lp_alu_Alu_step(lean_object*, lean_object*);
extern lean_object* lp_alu_Alu_opI;
lean_object* l_List_getD___redArg(lean_object*, lean_object*, lean_object*);
extern lean_object* lp_sparkle_Sparkle_Core_Domain_defaultDomain;
lean_object* l_List_lengthTR___redArg(lean_object*);
lean_object* lp_alu_Alu_alu(lean_object*, lean_object*);
lean_object* l_BitVec_extractLsb_x27___redArg(lean_object*, lean_object*, lean_object*);
uint8_t lean_nat_dec_eq(lean_object*, lean_object*);
extern lean_object* lp_alu_Alu_opY;
extern lean_object* lp_alu_Alu_opT;
lean_object* lean_string_append(lean_object*, lean_object*);
lean_object* l_BitVec_toInt(lean_object*, lean_object*);
lean_object* l_Int_repr(lean_object*);
lean_object* l_Nat_reprFast(lean_object*);
lean_object* lp_alu_Alu_p0Numerator(lean_object*);
lean_object* lp_sparkle_IO_println___at___00Sparkle_Backend_VCD_writeVCDFile_spec__0(lean_object*);
extern lean_object* lp_alu_Alu_poles;
static lean_once_cell_t lp_alu_prefixOf___closed__0_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__0;
static lean_once_cell_t lp_alu_prefixOf___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__1;
static lean_once_cell_t lp_alu_prefixOf___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__2;
static lean_once_cell_t lp_alu_prefixOf___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__3;
static lean_once_cell_t lp_alu_prefixOf___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__4;
static lean_once_cell_t lp_alu_prefixOf___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__5;
static lean_once_cell_t lp_alu_prefixOf___closed__6_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__6;
static lean_once_cell_t lp_alu_prefixOf___closed__7_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_prefixOf___closed__7;
LEAN_EXPORT lean_object* lp_alu_prefixOf(uint8_t);
LEAN_EXPORT lean_object* lp_alu_prefixOf___boxed(lean_object*);
static const lean_string_object lp_alu_poleName___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "+x"};
static const lean_object* lp_alu_poleName___closed__0 = (const lean_object*)&lp_alu_poleName___closed__0_value;
static const lean_string_object lp_alu_poleName___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "-x"};
static const lean_object* lp_alu_poleName___closed__1 = (const lean_object*)&lp_alu_poleName___closed__1_value;
static const lean_string_object lp_alu_poleName___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "+y"};
static const lean_object* lp_alu_poleName___closed__2 = (const lean_object*)&lp_alu_poleName___closed__2_value;
static const lean_string_object lp_alu_poleName___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "-y"};
static const lean_object* lp_alu_poleName___closed__3 = (const lean_object*)&lp_alu_poleName___closed__3_value;
static const lean_string_object lp_alu_poleName___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "+z"};
static const lean_object* lp_alu_poleName___closed__4 = (const lean_object*)&lp_alu_poleName___closed__4_value;
static const lean_string_object lp_alu_poleName___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 3, .m_capacity = 3, .m_length = 2, .m_data = "-z"};
static const lean_object* lp_alu_poleName___closed__5 = (const lean_object*)&lp_alu_poleName___closed__5_value;
LEAN_EXPORT lean_object* lp_alu_poleName(uint8_t);
LEAN_EXPORT lean_object* lp_alu_poleName___boxed(lean_object*);
static const lean_string_object lp_alu_opName___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "\?"};
static const lean_object* lp_alu_opName___closed__0 = (const lean_object*)&lp_alu_opName___closed__0_value;
static const lean_string_object lp_alu_opName___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "T"};
static const lean_object* lp_alu_opName___closed__1 = (const lean_object*)&lp_alu_opName___closed__1_value;
static const lean_string_object lp_alu_opName___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "S"};
static const lean_object* lp_alu_opName___closed__2 = (const lean_object*)&lp_alu_opName___closed__2_value;
static const lean_string_object lp_alu_opName___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "H"};
static const lean_object* lp_alu_opName___closed__3 = (const lean_object*)&lp_alu_opName___closed__3_value;
static const lean_string_object lp_alu_opName___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "Z"};
static const lean_object* lp_alu_opName___closed__4 = (const lean_object*)&lp_alu_opName___closed__4_value;
static const lean_string_object lp_alu_opName___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "Y"};
static const lean_object* lp_alu_opName___closed__5 = (const lean_object*)&lp_alu_opName___closed__5_value;
static const lean_string_object lp_alu_opName___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "X"};
static const lean_object* lp_alu_opName___closed__6 = (const lean_object*)&lp_alu_opName___closed__6_value;
static const lean_string_object lp_alu_opName___closed__7_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = "I"};
static const lean_object* lp_alu_opName___closed__7 = (const lean_object*)&lp_alu_opName___closed__7_value;
LEAN_EXPORT lean_object* lp_alu_opName(lean_object*);
LEAN_EXPORT lean_object* lp_alu_opName___boxed(lean_object*);
static const lean_string_object lp_alu_fmt___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 2, .m_capacity = 2, .m_length = 1, .m_data = ","};
static const lean_object* lp_alu_fmt___closed__0 = (const lean_object*)&lp_alu_fmt___closed__0_value;
LEAN_EXPORT lean_object* lp_alu_fmt(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_foldl___at___00specAfter_spec__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_foldl___at___00specAfter_spec__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_specAfter(lean_object*);
LEAN_EXPORT lean_object* lp_alu_specAfter___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_designAfter___lam__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_designAfter___lam__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_designAfter(lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg(lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg___boxed(lean_object*, lean_object*, lean_object*);
static const lean_string_object lp_alu_main___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 46, .m_capacity = 46, .m_length = 45, .m_data = "op,pole,design(x,y,z,p0num),spec(x,y,z,p0num)"};
static const lean_object* lp_alu_main___closed__0 = (const lean_object*)&lp_alu_main___closed__0_value;
static lean_once_cell_t lp_alu_main___closed__1_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__1;
static lean_once_cell_t lp_alu_main___closed__2_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__2;
static lean_once_cell_t lp_alu_main___closed__3_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__3;
static lean_once_cell_t lp_alu_main___closed__4_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__4;
static lean_once_cell_t lp_alu_main___closed__5_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__5;
static lean_once_cell_t lp_alu_main___closed__6_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__6;
static lean_once_cell_t lp_alu_main___closed__7_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_alu_main___closed__7;
LEAN_EXPORT lean_object* _lean_main();
LEAN_EXPORT lean_object* lp_alu_main___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___boxed(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___boxed(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
static lean_object* _init_lp_alu_prefixOf___closed__0(void){
_start:
{
lean_object* v___x_1_; lean_object* v___x_2_; lean_object* v___x_3_; 
v___x_1_ = lean_box(0);
v___x_2_ = lp_alu_Alu_opH;
v___x_3_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_3_, 0, v___x_2_);
lean_ctor_set(v___x_3_, 1, v___x_1_);
return v___x_3_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__1(void){
_start:
{
lean_object* v___x_4_; lean_object* v___x_5_; lean_object* v___x_6_; 
v___x_4_ = lean_box(0);
v___x_5_ = lp_alu_Alu_opZ;
v___x_6_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_6_, 0, v___x_5_);
lean_ctor_set(v___x_6_, 1, v___x_4_);
return v___x_6_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__2(void){
_start:
{
lean_object* v___x_7_; lean_object* v___x_8_; lean_object* v___x_9_; 
v___x_7_ = lean_obj_once(&lp_alu_prefixOf___closed__1, &lp_alu_prefixOf___closed__1_once, _init_lp_alu_prefixOf___closed__1);
v___x_8_ = lp_alu_Alu_opH;
v___x_9_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_9_, 0, v___x_8_);
lean_ctor_set(v___x_9_, 1, v___x_7_);
return v___x_9_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__3(void){
_start:
{
lean_object* v___x_10_; lean_object* v___x_11_; lean_object* v___x_12_; 
v___x_10_ = lean_box(0);
v___x_11_ = lp_alu_Alu_opS;
v___x_12_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_12_, 0, v___x_11_);
lean_ctor_set(v___x_12_, 1, v___x_10_);
return v___x_12_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__4(void){
_start:
{
lean_object* v___x_13_; lean_object* v___x_14_; lean_object* v___x_15_; 
v___x_13_ = lean_obj_once(&lp_alu_prefixOf___closed__3, &lp_alu_prefixOf___closed__3_once, _init_lp_alu_prefixOf___closed__3);
v___x_14_ = lp_alu_Alu_opH;
v___x_15_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_15_, 0, v___x_14_);
lean_ctor_set(v___x_15_, 1, v___x_13_);
return v___x_15_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__5(void){
_start:
{
lean_object* v___x_16_; lean_object* v___x_17_; lean_object* v___x_18_; 
v___x_16_ = lean_obj_once(&lp_alu_prefixOf___closed__1, &lp_alu_prefixOf___closed__1_once, _init_lp_alu_prefixOf___closed__1);
v___x_17_ = lp_alu_Alu_opS;
v___x_18_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_18_, 0, v___x_17_);
lean_ctor_set(v___x_18_, 1, v___x_16_);
return v___x_18_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__6(void){
_start:
{
lean_object* v___x_19_; lean_object* v___x_20_; lean_object* v___x_21_; 
v___x_19_ = lean_obj_once(&lp_alu_prefixOf___closed__5, &lp_alu_prefixOf___closed__5_once, _init_lp_alu_prefixOf___closed__5);
v___x_20_ = lp_alu_Alu_opH;
v___x_21_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_21_, 0, v___x_20_);
lean_ctor_set(v___x_21_, 1, v___x_19_);
return v___x_21_;
}
}
static lean_object* _init_lp_alu_prefixOf___closed__7(void){
_start:
{
lean_object* v___x_22_; lean_object* v___x_23_; lean_object* v___x_24_; 
v___x_22_ = lean_box(0);
v___x_23_ = lp_alu_Alu_opX;
v___x_24_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_24_, 0, v___x_23_);
lean_ctor_set(v___x_24_, 1, v___x_22_);
return v___x_24_;
}
}
LEAN_EXPORT lean_object* lp_alu_prefixOf(uint8_t v_x_25_){
_start:
{
switch(v_x_25_)
{
case 0:
{
lean_object* v___x_26_; 
v___x_26_ = lean_obj_once(&lp_alu_prefixOf___closed__0, &lp_alu_prefixOf___closed__0_once, _init_lp_alu_prefixOf___closed__0);
return v___x_26_;
}
case 1:
{
lean_object* v___x_27_; 
v___x_27_ = lean_obj_once(&lp_alu_prefixOf___closed__2, &lp_alu_prefixOf___closed__2_once, _init_lp_alu_prefixOf___closed__2);
return v___x_27_;
}
case 2:
{
lean_object* v___x_28_; 
v___x_28_ = lean_obj_once(&lp_alu_prefixOf___closed__4, &lp_alu_prefixOf___closed__4_once, _init_lp_alu_prefixOf___closed__4);
return v___x_28_;
}
case 3:
{
lean_object* v___x_29_; 
v___x_29_ = lean_obj_once(&lp_alu_prefixOf___closed__6, &lp_alu_prefixOf___closed__6_once, _init_lp_alu_prefixOf___closed__6);
return v___x_29_;
}
case 4:
{
lean_object* v___x_30_; 
v___x_30_ = lean_box(0);
return v___x_30_;
}
default: 
{
lean_object* v___x_31_; 
v___x_31_ = lean_obj_once(&lp_alu_prefixOf___closed__7, &lp_alu_prefixOf___closed__7_once, _init_lp_alu_prefixOf___closed__7);
return v___x_31_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_prefixOf___boxed(lean_object* v_x_32_){
_start:
{
uint8_t v_x_133__boxed_33_; lean_object* v_res_34_; 
v_x_133__boxed_33_ = lean_unbox(v_x_32_);
v_res_34_ = lp_alu_prefixOf(v_x_133__boxed_33_);
return v_res_34_;
}
}
LEAN_EXPORT lean_object* lp_alu_poleName(uint8_t v_x_41_){
_start:
{
switch(v_x_41_)
{
case 0:
{
lean_object* v___x_42_; 
v___x_42_ = ((lean_object*)(lp_alu_poleName___closed__0));
return v___x_42_;
}
case 1:
{
lean_object* v___x_43_; 
v___x_43_ = ((lean_object*)(lp_alu_poleName___closed__1));
return v___x_43_;
}
case 2:
{
lean_object* v___x_44_; 
v___x_44_ = ((lean_object*)(lp_alu_poleName___closed__2));
return v___x_44_;
}
case 3:
{
lean_object* v___x_45_; 
v___x_45_ = ((lean_object*)(lp_alu_poleName___closed__3));
return v___x_45_;
}
case 4:
{
lean_object* v___x_46_; 
v___x_46_ = ((lean_object*)(lp_alu_poleName___closed__4));
return v___x_46_;
}
default: 
{
lean_object* v___x_47_; 
v___x_47_ = ((lean_object*)(lp_alu_poleName___closed__5));
return v___x_47_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_poleName___boxed(lean_object* v_x_48_){
_start:
{
uint8_t v_x_58__boxed_49_; lean_object* v_res_50_; 
v_x_58__boxed_49_ = lean_unbox(v_x_48_);
v_res_50_ = lp_alu_poleName(v_x_58__boxed_49_);
return v_res_50_;
}
}
LEAN_EXPORT lean_object* lp_alu_opName(lean_object* v_o_59_){
_start:
{
lean_object* v___x_60_; uint8_t v___x_61_; 
v___x_60_ = lp_alu_Alu_opI;
v___x_61_ = lean_nat_dec_eq(v_o_59_, v___x_60_);
if (v___x_61_ == 0)
{
lean_object* v___x_62_; uint8_t v___x_63_; 
v___x_62_ = lp_alu_Alu_opX;
v___x_63_ = lean_nat_dec_eq(v_o_59_, v___x_62_);
if (v___x_63_ == 0)
{
lean_object* v___x_64_; uint8_t v___x_65_; 
v___x_64_ = lp_alu_Alu_opY;
v___x_65_ = lean_nat_dec_eq(v_o_59_, v___x_64_);
if (v___x_65_ == 0)
{
lean_object* v___x_66_; uint8_t v___x_67_; 
v___x_66_ = lp_alu_Alu_opZ;
v___x_67_ = lean_nat_dec_eq(v_o_59_, v___x_66_);
if (v___x_67_ == 0)
{
lean_object* v___x_68_; uint8_t v___x_69_; 
v___x_68_ = lp_alu_Alu_opH;
v___x_69_ = lean_nat_dec_eq(v_o_59_, v___x_68_);
if (v___x_69_ == 0)
{
lean_object* v___x_70_; uint8_t v___x_71_; 
v___x_70_ = lp_alu_Alu_opS;
v___x_71_ = lean_nat_dec_eq(v_o_59_, v___x_70_);
if (v___x_71_ == 0)
{
lean_object* v___x_72_; uint8_t v___x_73_; 
v___x_72_ = lp_alu_Alu_opT;
v___x_73_ = lean_nat_dec_eq(v_o_59_, v___x_72_);
if (v___x_73_ == 0)
{
lean_object* v___x_74_; 
v___x_74_ = ((lean_object*)(lp_alu_opName___closed__0));
return v___x_74_;
}
else
{
lean_object* v___x_75_; 
v___x_75_ = ((lean_object*)(lp_alu_opName___closed__1));
return v___x_75_;
}
}
else
{
lean_object* v___x_76_; 
v___x_76_ = ((lean_object*)(lp_alu_opName___closed__2));
return v___x_76_;
}
}
else
{
lean_object* v___x_77_; 
v___x_77_ = ((lean_object*)(lp_alu_opName___closed__3));
return v___x_77_;
}
}
else
{
lean_object* v___x_78_; 
v___x_78_ = ((lean_object*)(lp_alu_opName___closed__4));
return v___x_78_;
}
}
else
{
lean_object* v___x_79_; 
v___x_79_ = ((lean_object*)(lp_alu_opName___closed__5));
return v___x_79_;
}
}
else
{
lean_object* v___x_80_; 
v___x_80_ = ((lean_object*)(lp_alu_opName___closed__6));
return v___x_80_;
}
}
else
{
lean_object* v___x_81_; 
v___x_81_ = ((lean_object*)(lp_alu_opName___closed__7));
return v___x_81_;
}
}
}
LEAN_EXPORT lean_object* lp_alu_opName___boxed(lean_object* v_o_82_){
_start:
{
lean_object* v_res_83_; 
v_res_83_ = lp_alu_opName(v_o_82_);
lean_dec(v_o_82_);
return v_res_83_;
}
}
LEAN_EXPORT lean_object* lp_alu_fmt(lean_object* v_x_85_, lean_object* v_y_86_, lean_object* v_z_87_, lean_object* v_p_88_){
_start:
{
lean_object* v___x_89_; lean_object* v___x_90_; lean_object* v___x_91_; lean_object* v___x_92_; lean_object* v___x_93_; lean_object* v___x_94_; lean_object* v___x_95_; lean_object* v___x_96_; lean_object* v___x_97_; lean_object* v___x_98_; lean_object* v___x_99_; lean_object* v___x_100_; lean_object* v___x_101_; lean_object* v___x_102_; lean_object* v___x_103_; 
v___x_89_ = lean_unsigned_to_nat(16u);
v___x_90_ = l_BitVec_toInt(v___x_89_, v_x_85_);
v___x_91_ = l_Int_repr(v___x_90_);
lean_dec(v___x_90_);
v___x_92_ = ((lean_object*)(lp_alu_fmt___closed__0));
v___x_93_ = lean_string_append(v___x_91_, v___x_92_);
v___x_94_ = l_BitVec_toInt(v___x_89_, v_y_86_);
v___x_95_ = l_Int_repr(v___x_94_);
lean_dec(v___x_94_);
v___x_96_ = lean_string_append(v___x_93_, v___x_95_);
lean_dec_ref(v___x_95_);
v___x_97_ = lean_string_append(v___x_96_, v___x_92_);
v___x_98_ = l_BitVec_toInt(v___x_89_, v_z_87_);
v___x_99_ = l_Int_repr(v___x_98_);
lean_dec(v___x_98_);
v___x_100_ = lean_string_append(v___x_97_, v___x_99_);
lean_dec_ref(v___x_99_);
v___x_101_ = lean_string_append(v___x_100_, v___x_92_);
v___x_102_ = l_Nat_reprFast(v_p_88_);
v___x_103_ = lean_string_append(v___x_101_, v___x_102_);
lean_dec_ref(v___x_102_);
return v___x_103_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_foldl___at___00specAfter_spec__0(lean_object* v_x_104_, lean_object* v_x_105_){
_start:
{
if (lean_obj_tag(v_x_105_) == 0)
{
return v_x_104_;
}
else
{
lean_object* v_head_106_; lean_object* v_tail_107_; lean_object* v___x_108_; 
v_head_106_ = lean_ctor_get(v_x_105_, 0);
v_tail_107_ = lean_ctor_get(v_x_105_, 1);
v___x_108_ = lp_alu_Alu_step(v_head_106_, v_x_104_);
v_x_104_ = v___x_108_;
v_x_105_ = v_tail_107_;
goto _start;
}
}
}
LEAN_EXPORT lean_object* lp_alu_List_foldl___at___00specAfter_spec__0___boxed(lean_object* v_x_110_, lean_object* v_x_111_){
_start:
{
lean_object* v_res_112_; 
v_res_112_ = lp_alu_List_foldl___at___00specAfter_spec__0(v_x_110_, v_x_111_);
lean_dec(v_x_111_);
return v_res_112_;
}
}
LEAN_EXPORT lean_object* lp_alu_specAfter(lean_object* v_ops_113_){
_start:
{
lean_object* v___x_114_; lean_object* v___x_115_; 
v___x_114_ = lp_alu_Alu_init;
v___x_115_ = lp_alu_List_foldl___at___00specAfter_spec__0(v___x_114_, v_ops_113_);
return v___x_115_;
}
}
LEAN_EXPORT lean_object* lp_alu_specAfter___boxed(lean_object* v_ops_116_){
_start:
{
lean_object* v_res_117_; 
v_res_117_ = lp_alu_specAfter(v_ops_116_);
lean_dec(v_ops_116_);
return v_res_117_;
}
}
LEAN_EXPORT lean_object* lp_alu_designAfter___lam__0(lean_object* v_ops_118_, lean_object* v_t_119_){
_start:
{
lean_object* v___x_120_; lean_object* v___x_121_; 
v___x_120_ = lp_alu_Alu_opI;
v___x_121_ = l_List_getD___redArg(v_ops_118_, v_t_119_, v___x_120_);
return v___x_121_;
}
}
LEAN_EXPORT lean_object* lp_alu_designAfter___lam__0___boxed(lean_object* v_ops_122_, lean_object* v_t_123_){
_start:
{
lean_object* v_res_124_; 
v_res_124_ = lp_alu_designAfter___lam__0(v_ops_122_, v_t_123_);
lean_dec(v_ops_122_);
return v_res_124_;
}
}
LEAN_EXPORT lean_object* lp_alu_designAfter(lean_object* v_ops_125_){
_start:
{
lean_object* v_opSig_126_; lean_object* v___x_127_; lean_object* v___x_128_; lean_object* v___x_12__overap_129_; lean_object* v___x_130_; 
lean_inc(v_ops_125_);
v_opSig_126_ = lean_alloc_closure((void*)(lp_alu_designAfter___lam__0___boxed), 2, 1);
lean_closure_set(v_opSig_126_, 0, v_ops_125_);
v___x_127_ = lp_sparkle_Sparkle_Core_Domain_defaultDomain;
v___x_128_ = l_List_lengthTR___redArg(v_ops_125_);
lean_dec(v_ops_125_);
v___x_12__overap_129_ = lp_alu_Alu_alu(v___x_127_, v_opSig_126_);
v___x_130_ = lean_apply_1(v___x_12__overap_129_, v___x_128_);
return v___x_130_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg(lean_object* v_a_131_, lean_object* v_as_x27_132_, lean_object* v_b_133_){
_start:
{
if (lean_obj_tag(v_as_x27_132_) == 0)
{
lean_object* v___x_135_; 
lean_dec(v_a_131_);
v___x_135_ = lean_alloc_ctor(0, 1, 0);
lean_ctor_set(v___x_135_, 0, v_b_133_);
return v___x_135_;
}
else
{
lean_object* v_head_136_; lean_object* v_tail_137_; lean_object* v___x_138_; uint8_t v___x_139_; lean_object* v___x_140_; lean_object* v___x_141_; lean_object* v___x_142_; lean_object* v___x_143_; lean_object* v_x_144_; lean_object* v_y_145_; lean_object* v_z_146_; lean_object* v___x_147_; lean_object* v___x_148_; lean_object* v___x_149_; lean_object* v___x_150_; lean_object* v___x_151_; lean_object* v___x_152_; lean_object* v___x_153_; lean_object* v___x_154_; lean_object* v___x_155_; lean_object* v___x_156_; lean_object* v___x_157_; lean_object* v___x_158_; uint8_t v___x_159_; lean_object* v___x_160_; lean_object* v___x_161_; lean_object* v___x_162_; lean_object* v___x_163_; lean_object* v___x_164_; lean_object* v___x_165_; lean_object* v___x_166_; lean_object* v___x_167_; lean_object* v___x_168_; lean_object* v___x_169_; 
v_head_136_ = lean_ctor_get(v_as_x27_132_, 0);
v_tail_137_ = lean_ctor_get(v_as_x27_132_, 1);
v___x_138_ = lean_box(0);
v___x_139_ = lean_unbox(v_head_136_);
v___x_140_ = lp_alu_prefixOf(v___x_139_);
lean_inc(v_a_131_);
v___x_141_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_141_, 0, v_a_131_);
lean_ctor_set(v___x_141_, 1, v___x_138_);
v___x_142_ = l_List_appendTR___redArg(v___x_140_, v___x_141_);
v___x_143_ = lp_alu_specAfter(v___x_142_);
v_x_144_ = lean_ctor_get(v___x_143_, 0);
lean_inc(v_x_144_);
v_y_145_ = lean_ctor_get(v___x_143_, 1);
lean_inc(v_y_145_);
v_z_146_ = lean_ctor_get(v___x_143_, 2);
lean_inc(v_z_146_);
v___x_147_ = lp_alu_designAfter(v___x_142_);
v___x_148_ = lean_unsigned_to_nat(48u);
v___x_149_ = lean_unsigned_to_nat(16u);
v___x_150_ = l_BitVec_extractLsb_x27___redArg(v___x_148_, v___x_149_, v___x_147_);
v___x_151_ = lean_unsigned_to_nat(32u);
v___x_152_ = l_BitVec_extractLsb_x27___redArg(v___x_151_, v___x_149_, v___x_147_);
v___x_153_ = l_BitVec_extractLsb_x27___redArg(v___x_149_, v___x_149_, v___x_147_);
v___x_154_ = lean_unsigned_to_nat(0u);
v___x_155_ = l_BitVec_extractLsb_x27___redArg(v___x_154_, v___x_149_, v___x_147_);
lean_dec(v___x_147_);
v___x_156_ = lp_alu_opName(v_a_131_);
v___x_157_ = ((lean_object*)(lp_alu_fmt___closed__0));
v___x_158_ = lean_string_append(v___x_156_, v___x_157_);
v___x_159_ = lean_unbox(v_head_136_);
v___x_160_ = lp_alu_poleName(v___x_159_);
v___x_161_ = lean_string_append(v___x_158_, v___x_160_);
lean_dec_ref(v___x_160_);
v___x_162_ = lean_string_append(v___x_161_, v___x_157_);
v___x_163_ = lp_alu_fmt(v___x_150_, v___x_152_, v___x_153_, v___x_155_);
v___x_164_ = lean_string_append(v___x_162_, v___x_163_);
lean_dec_ref(v___x_163_);
v___x_165_ = lean_string_append(v___x_164_, v___x_157_);
v___x_166_ = lp_alu_Alu_p0Numerator(v___x_143_);
lean_dec_ref(v___x_143_);
v___x_167_ = lp_alu_fmt(v_x_144_, v_y_145_, v_z_146_, v___x_166_);
v___x_168_ = lean_string_append(v___x_165_, v___x_167_);
lean_dec_ref(v___x_167_);
v___x_169_ = lp_sparkle_IO_println___at___00Sparkle_Backend_VCD_writeVCDFile_spec__0(v___x_168_);
if (lean_obj_tag(v___x_169_) == 0)
{
lean_object* v___x_170_; 
lean_dec_ref_known(v___x_169_, 1);
v___x_170_ = lean_box(0);
v_as_x27_132_ = v_tail_137_;
v_b_133_ = v___x_170_;
goto _start;
}
else
{
lean_dec(v_a_131_);
return v___x_169_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg___boxed(lean_object* v_a_172_, lean_object* v_as_x27_173_, lean_object* v_b_174_, lean_object* v___y_175_){
_start:
{
lean_object* v_res_176_; 
v_res_176_ = lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg(v_a_172_, v_as_x27_173_, v_b_174_);
lean_dec(v_as_x27_173_);
return v_res_176_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg(lean_object* v_as_x27_177_, lean_object* v_b_178_){
_start:
{
if (lean_obj_tag(v_as_x27_177_) == 0)
{
lean_object* v___x_180_; 
v___x_180_ = lean_alloc_ctor(0, 1, 0);
lean_ctor_set(v___x_180_, 0, v_b_178_);
return v___x_180_;
}
else
{
lean_object* v_head_181_; lean_object* v_tail_182_; lean_object* v___x_183_; lean_object* v___x_184_; lean_object* v___x_185_; 
v_head_181_ = lean_ctor_get(v_as_x27_177_, 0);
v_tail_182_ = lean_ctor_get(v_as_x27_177_, 1);
v___x_183_ = lean_box(0);
v___x_184_ = lp_alu_Alu_poles;
lean_inc(v_head_181_);
v___x_185_ = lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg(v_head_181_, v___x_184_, v___x_183_);
if (lean_obj_tag(v___x_185_) == 0)
{
lean_dec_ref_known(v___x_185_, 1);
v_as_x27_177_ = v_tail_182_;
v_b_178_ = v___x_183_;
goto _start;
}
else
{
return v___x_185_;
}
}
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg___boxed(lean_object* v_as_x27_187_, lean_object* v_b_188_, lean_object* v___y_189_){
_start:
{
lean_object* v_res_190_; 
v_res_190_ = lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg(v_as_x27_187_, v_b_188_);
lean_dec(v_as_x27_187_);
return v_res_190_;
}
}
static lean_object* _init_lp_alu_main___closed__1(void){
_start:
{
lean_object* v___x_192_; lean_object* v___x_193_; lean_object* v___x_194_; 
v___x_192_ = lean_box(0);
v___x_193_ = lp_alu_Alu_opT;
v___x_194_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_194_, 0, v___x_193_);
lean_ctor_set(v___x_194_, 1, v___x_192_);
return v___x_194_;
}
}
static lean_object* _init_lp_alu_main___closed__2(void){
_start:
{
lean_object* v___x_195_; lean_object* v___x_196_; lean_object* v___x_197_; 
v___x_195_ = lean_obj_once(&lp_alu_main___closed__1, &lp_alu_main___closed__1_once, _init_lp_alu_main___closed__1);
v___x_196_ = lp_alu_Alu_opS;
v___x_197_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_197_, 0, v___x_196_);
lean_ctor_set(v___x_197_, 1, v___x_195_);
return v___x_197_;
}
}
static lean_object* _init_lp_alu_main___closed__3(void){
_start:
{
lean_object* v___x_198_; lean_object* v___x_199_; lean_object* v___x_200_; 
v___x_198_ = lean_obj_once(&lp_alu_main___closed__2, &lp_alu_main___closed__2_once, _init_lp_alu_main___closed__2);
v___x_199_ = lp_alu_Alu_opH;
v___x_200_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_200_, 0, v___x_199_);
lean_ctor_set(v___x_200_, 1, v___x_198_);
return v___x_200_;
}
}
static lean_object* _init_lp_alu_main___closed__4(void){
_start:
{
lean_object* v___x_201_; lean_object* v___x_202_; lean_object* v___x_203_; 
v___x_201_ = lean_obj_once(&lp_alu_main___closed__3, &lp_alu_main___closed__3_once, _init_lp_alu_main___closed__3);
v___x_202_ = lp_alu_Alu_opZ;
v___x_203_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_203_, 0, v___x_202_);
lean_ctor_set(v___x_203_, 1, v___x_201_);
return v___x_203_;
}
}
static lean_object* _init_lp_alu_main___closed__5(void){
_start:
{
lean_object* v___x_204_; lean_object* v___x_205_; lean_object* v___x_206_; 
v___x_204_ = lean_obj_once(&lp_alu_main___closed__4, &lp_alu_main___closed__4_once, _init_lp_alu_main___closed__4);
v___x_205_ = lp_alu_Alu_opY;
v___x_206_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_206_, 0, v___x_205_);
lean_ctor_set(v___x_206_, 1, v___x_204_);
return v___x_206_;
}
}
static lean_object* _init_lp_alu_main___closed__6(void){
_start:
{
lean_object* v___x_207_; lean_object* v___x_208_; lean_object* v___x_209_; 
v___x_207_ = lean_obj_once(&lp_alu_main___closed__5, &lp_alu_main___closed__5_once, _init_lp_alu_main___closed__5);
v___x_208_ = lp_alu_Alu_opX;
v___x_209_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_209_, 0, v___x_208_);
lean_ctor_set(v___x_209_, 1, v___x_207_);
return v___x_209_;
}
}
static lean_object* _init_lp_alu_main___closed__7(void){
_start:
{
lean_object* v___x_210_; lean_object* v___x_211_; lean_object* v___x_212_; 
v___x_210_ = lean_obj_once(&lp_alu_main___closed__6, &lp_alu_main___closed__6_once, _init_lp_alu_main___closed__6);
v___x_211_ = lp_alu_Alu_opI;
v___x_212_ = lean_alloc_ctor(1, 2, 0);
lean_ctor_set(v___x_212_, 0, v___x_211_);
lean_ctor_set(v___x_212_, 1, v___x_210_);
return v___x_212_;
}
}
LEAN_EXPORT lean_object* _lean_main(){
_start:
{
lean_object* v___x_214_; lean_object* v___x_215_; 
v___x_214_ = ((lean_object*)(lp_alu_main___closed__0));
v___x_215_ = lp_sparkle_IO_println___at___00Sparkle_Backend_VCD_writeVCDFile_spec__0(v___x_214_);
if (lean_obj_tag(v___x_215_) == 0)
{
lean_object* v___x_216_; lean_object* v___x_217_; lean_object* v___x_218_; 
lean_dec_ref_known(v___x_215_, 1);
v___x_216_ = lean_obj_once(&lp_alu_main___closed__7, &lp_alu_main___closed__7_once, _init_lp_alu_main___closed__7);
v___x_217_ = lean_box(0);
v___x_218_ = lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg(v___x_216_, v___x_217_);
if (lean_obj_tag(v___x_218_) == 0)
{
lean_object* v___x_220_; uint8_t v_isShared_221_; uint8_t v_isSharedCheck_225_; 
v_isSharedCheck_225_ = !lean_is_exclusive(v___x_218_);
if (v_isSharedCheck_225_ == 0)
{
lean_object* v_unused_226_; 
v_unused_226_ = lean_ctor_get(v___x_218_, 0);
lean_dec(v_unused_226_);
v___x_220_ = v___x_218_;
v_isShared_221_ = v_isSharedCheck_225_;
goto v_resetjp_219_;
}
else
{
lean_dec(v___x_218_);
v___x_220_ = lean_box(0);
v_isShared_221_ = v_isSharedCheck_225_;
goto v_resetjp_219_;
}
v_resetjp_219_:
{
lean_object* v___x_223_; 
if (v_isShared_221_ == 0)
{
lean_ctor_set(v___x_220_, 0, v___x_217_);
v___x_223_ = v___x_220_;
goto v_reusejp_222_;
}
else
{
lean_object* v_reuseFailAlloc_224_; 
v_reuseFailAlloc_224_ = lean_alloc_ctor(0, 1, 0);
lean_ctor_set(v_reuseFailAlloc_224_, 0, v___x_217_);
v___x_223_ = v_reuseFailAlloc_224_;
goto v_reusejp_222_;
}
v_reusejp_222_:
{
return v___x_223_;
}
}
}
else
{
return v___x_218_;
}
}
else
{
return v___x_215_;
}
}
}
LEAN_EXPORT lean_object* lp_alu_main___boxed(lean_object* v_a_227_){
_start:
{
lean_object* v_res_228_; 
v_res_228_ = _lean_main();
return v_res_228_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0(lean_object* v_a_229_, lean_object* v_as_230_, lean_object* v_as_x27_231_, lean_object* v_b_232_, lean_object* v_a_233_){
_start:
{
lean_object* v___x_235_; 
v___x_235_ = lp_alu_List_forIn_x27_loop___at___00main_spec__0___redArg(v_a_229_, v_as_x27_231_, v_b_232_);
return v___x_235_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__0___boxed(lean_object* v_a_236_, lean_object* v_as_237_, lean_object* v_as_x27_238_, lean_object* v_b_239_, lean_object* v_a_240_, lean_object* v___y_241_){
_start:
{
lean_object* v_res_242_; 
v_res_242_ = lp_alu_List_forIn_x27_loop___at___00main_spec__0(v_a_236_, v_as_237_, v_as_x27_238_, v_b_239_, v_a_240_);
lean_dec(v_as_x27_238_);
lean_dec(v_as_237_);
return v_res_242_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1(lean_object* v_as_243_, lean_object* v_as_x27_244_, lean_object* v_b_245_, lean_object* v_a_246_){
_start:
{
lean_object* v___x_248_; 
v___x_248_ = lp_alu_List_forIn_x27_loop___at___00main_spec__1___redArg(v_as_x27_244_, v_b_245_);
return v___x_248_;
}
}
LEAN_EXPORT lean_object* lp_alu_List_forIn_x27_loop___at___00main_spec__1___boxed(lean_object* v_as_249_, lean_object* v_as_x27_250_, lean_object* v_b_251_, lean_object* v_a_252_, lean_object* v___y_253_){
_start:
{
lean_object* v_res_254_; 
v_res_254_ = lp_alu_List_forIn_x27_loop___at___00main_spec__1(v_as_249_, v_as_x27_250_, v_b_251_, v_a_252_);
lean_dec(v_as_x27_250_);
lean_dec(v_as_249_);
return v_res_254_;
}
}
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_alu_Alu(uint8_t builtin);
static bool _G_initialized = false;
LEAN_EXPORT lean_object* initialize_alu_Main(uint8_t builtin) {
lean_object * res;
if (_G_initialized) return lean_io_result_mk_ok(lean_box(0));
_G_initialized = true;
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_alu_Alu(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
return lean_io_result_mk_ok(lean_box(0));
}
char ** lean_setup_args(int argc, char ** argv);
void lean_initialize();
#if defined(WIN32) || defined(_WIN32)
#include <windows.h>
#endif
lean_object* run_main(int argc, char ** argv) {
    return _lean_main();
}
int main(int argc, char ** argv) {
#if defined(WIN32) || defined(_WIN32)
  SetErrorMode(SEM_FAILCRITICALERRORS);
  SetConsoleOutputCP(CP_UTF8);
#endif
  lean_object* res;
  argv = lean_setup_args(argc, argv);
  lean_initialize();
  res = initialize_alu_Main(1 /* builtin */);
  lean_io_mark_end_initialization();
  if (lean_io_result_is_ok(res)) {
    lean_dec_ref(res);
    lean_init_task_manager();
    res = lean_run_main(&run_main, argc, argv);
  }
  lean_finalize_task_manager();
  if (lean_io_result_is_ok(res)) {
    int ret = 0;
    lean_dec_ref(res);
    return ret;
  } else {
    lean_io_result_show_error(res);
    lean_dec_ref(res);
    return 1;
  }
}
#ifdef __cplusplus
}
#endif
