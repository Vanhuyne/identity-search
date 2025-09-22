package com.dev.identityhup.model;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class WalletIdentity {
    private String id;
    private String platform;
    private String url;
    private String avatar;
    private Social social;
    private String username;
    private List<Source> sources;
}
