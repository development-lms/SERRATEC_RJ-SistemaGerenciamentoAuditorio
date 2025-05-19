package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserServicee {
    private UserRepository userRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;
    private PasswordEncoder passwordEncoder;
    private CompanyRepository companyRepository;

//    public Page<UsersDTO> getAllUsers(Pageable pageable) {
//        return userRepository.findAllAsUserDto(pageable);
//    }
//
//    public UsersDTO getUserById(UUID userId) {
//        return userRepository.findByIdAsUserDto(userId).orElseThrow(() ->
//                new NotFoundException("User not found."));
//    }
//
//    public List<UsersDTO> getUserByUsername(String username) {
//        return userRepository.findByUsernameAsUserDto(username).orElseThrow(() ->
//                new NotFoundException("User not found.")); // TODO após verificação estrutura melhor a entrega dessa informação para o usuário;
//    }
//
//    //TODO: Testar
//    // criar um metodo para validar o cpf
//    public Optional<List<UserRegistrationRequest>>getUserByStatus(RequestStatus status){
//        return Optional.ofNullable(userRegistrationRequestRepository.findByStatus(status).orElseThrow(() ->
//                new NotFoundException("Scheduling not found")));
//    }
//
//    public String userRegistrationRequest(UserRegistrationRequestDTO userRegistrationRequestDTO){
//       UserRegistrationRequest userRegistrationRequest = new UserRegistrationRequest();
//       String encryptedPassword = passwordEncoder.encode(userRegistrationRequestDTO.password());
//
//        Company company = companyRepository.findById(userRegistrationRequestDTO.companyId())
//                .orElseThrow(() -> new NotFoundException("Company not found."));
//
//        boolean cpfExists = userRepository.existsByCpfAndCompany(
//                userRegistrationRequest.getCpf(),
//                userRegistrationRequest.getCompany()
//        );
//
//        if (cpfExists) {
//            throw new IllegalArgumentException("CPF already registered with this company");
//        }
//
//        userRegistrationRequest.setUsername(userRegistrationRequestDTO.username());
//        userRegistrationRequest.setEmail(userRegistrationRequestDTO.email());
//        userRegistrationRequest.setPassword(encryptedPassword);
//        userRegistrationRequest.setCpf(userRegistrationRequestDTO.cpf());
//        userRegistrationRequest.setCompany(company);
//        userRegistrationRequest.setStatus(RequestStatus.PENDING);
//        userRegistrationRequest.setManagerId(userRegistrationRequestDTO.managerId());
//        userRegistrationRequest.setDecidedAt(userRegistrationRequestDTO.decidedAt());
//        userRegistrationRequest.setPhotoUrl(userRegistrationRequestDTO.photoUrl());
//        userRegistrationRequest.setPhoneNumber(userRegistrationRequestDTO.phoneNumber());
//        userRegistrationRequest.setRgNumber(userRegistrationRequestDTO.rgNumber());
//
//        userRegistrationRequestRepository.save(userRegistrationRequest);
//
//        return "User registration request created successfully";
//    }

//    public User getAuthenticatedUser() {
//        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
//        String username = authentication.getName();
//        return userRepository.findByUsername(username)
//                .orElseThrow(() -> new NotFoundException("Logged in user not found"));
//    }
}
