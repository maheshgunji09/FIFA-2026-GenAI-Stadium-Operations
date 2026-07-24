#pragma once
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

void launch_elementwise_mul(const float *a, const float *b, float *c, size_t n);
void launch_elementwise_relu(float *a, size_t n);

#ifdef __cplusplus
}
#endif
