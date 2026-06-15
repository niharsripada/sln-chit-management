package com.sln.sln_chit_management_api.entity;


import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "customers")
@JsonIgnoreProperties({
        "hibernateLazyInitializer",
        "handler"
})
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Customer Name is required")
    private String customerName;

    @NotBlank(message = "Phone Number is required")
    @Size(min = 10, max = 10,
            message = "Phone Number must be exactly 10 digits")
    @Pattern(regexp = "^[0-9]{10}$",
            message = "Phone Number must contain only digits")
    private String phone;

    @Email(message = "Invalid Email Format")
    private String email;

    @NotBlank(message = "Aadhaar Number is required")
    @Size(min = 12, max = 12,
            message = "Aadhaar Number must be 12 digits")
    @Pattern(regexp = "^[0-9]{12}$",
            message = "Aadhaar must contain only digits")
    private String aadhaar;

    private String nominee;

    private String address;

    private String profilePhoto;

    @JsonIgnoreProperties({"customers"})
@ManyToOne
@JoinColumn(name = "chit_group_id")
private ChitGroup chitGroup;

    public Customer() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAadhaar() {
        return aadhaar;
    }

    public void setAadhaar(String aadhaar) {
        this.aadhaar = aadhaar;
    }

    public String getNominee() {
        return nominee;
    }

    public void setNominee(String nominee) {
        this.nominee = nominee;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getProfilePhoto() {
        return profilePhoto;
    }

    public void setProfilePhoto(String profilePhoto) {
        this.profilePhoto = profilePhoto;
    }

    public ChitGroup getChitGroup() {
        return chitGroup;
    }

    public void setChitGroup(ChitGroup chitGroup) {
        this.chitGroup = chitGroup;
    }
}