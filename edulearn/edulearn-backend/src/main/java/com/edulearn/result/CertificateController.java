package com.edulearn.result;

import com.edulearn.common.ApiResponse;
import com.edulearn.security.CustomUserDetails;
import com.edulearn.user.User;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certificates")
public class CertificateController {

    private final CertificateService certificateService;

    public CertificateController(CertificateService certificateService) {
        this.certificateService = certificateService;
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<CertificateResponse>>> getMyCertificates(Authentication authentication) {
        String studentId = ((CustomUserDetails) authentication.getPrincipal()).getId();
        List<CertificateResponse> certificates = certificateService.getStudentCertificates(studentId);
        return ResponseEntity.ok(ApiResponse.ok(certificates));
    }

    @GetMapping("/attempt/{attemptId}")
    public ResponseEntity<ApiResponse<CertificateResponse>> getByAttemptId(
            @PathVariable String attemptId,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        Certificate cert = certificateService.getCertificateByAttemptId(attemptId, currentUser);
        return ResponseEntity.ok(ApiResponse.ok(new CertificateResponse(cert)));
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadCertificatePdf(
            @PathVariable String id,
            Authentication authentication) {
        User currentUser = ((CustomUserDetails) authentication.getPrincipal()).getUser();
        byte[] pdfBytes = certificateService.generatePdfForCertificate(id, currentUser);
        Certificate cert = certificateService.getCertificateById(id, currentUser);

        String filename = "Certificate-" + cert.getCertificateNumber() + ".pdf";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
