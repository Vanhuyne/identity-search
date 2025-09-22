package com.dev.identityhup.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class Social {
    private Boolean verified;
    private Integer followers;
    private Integer following;
}
