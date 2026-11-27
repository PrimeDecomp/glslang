#version 450
#ifndef GL_NV_shader_atomic_float
#error Missing NV float atomic extension macro
#endif
#ifndef GL_NV_shader_atomic_fp16_vector
#error Missing NV packed-half atomic extension macro
#endif

#extension GL_NV_shader_atomic_float : require
#extension GL_EXT_shader_atomic_float : disable
layout(binding = 0) buffer Data { float f; double d; };
layout(r32f, binding = 0) uniform image2D img;

void main()
{
    atomicAdd(f, 1.0);
    atomicExchange(f, 2.0);
    imageAtomicAdd(img, ivec2(0), 1.0);
#ifdef TEST_DOUBLE
    atomicAdd(d, 1.0lf);
#endif
}
