package com.dev.identityhup.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class Source {
    private String id;
    private String platform;
    private Boolean verified;
}
