#ifndef ROCM_DEVAGENT_JSON_OUTPUT_HPP
#define ROCM_DEVAGENT_JSON_OUTPUT_HPP

#include <iostream>
#include <string>
#include <sstream>

namespace rocm_devagent {

inline std::string escape_json(const std::string& s) {
    std::ostringstream o;
    for (char c : s) {
        if (c == '"') o << "\\\"";
        else if (c == '\\') o << "\\\\";
        else if (c == '\b') o << "\\b";
        else if (c == '\f') o << "\\f";
        else if (c == '\n') o << "\\n";
        else if (c == '\r') o << "\\r";
        else if (c == '\t') o << "\\t";
        else o << c;
    }
    return o.str();
}

} // namespace rocm_devagent

#endif // ROCM_DEVAGENT_JSON_OUTPUT_HPP
