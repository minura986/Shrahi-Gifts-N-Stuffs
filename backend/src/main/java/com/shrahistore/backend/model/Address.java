package com.shrahistore.backend.model;

import lombok.Data;

@Data
public class Address {
    private String fullName;
    private String street;
    private String city;
    private String state;
    private String postalCode;
    private String country;
}