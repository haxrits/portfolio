import React from 'react';
import type { CertificateItem } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Grid } from '@/components/layout/Grid';
import { Flex } from '@/components/layout/Flex';
import { Heading2, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Link } from '@/components/ui/Link';
import { EmptyState } from '@/components/ui/EmptyState';

export interface CertificationsGridProps {
  items: readonly CertificateItem[];
}

export function CertificationsGrid({ items }: CertificationsGridProps): React.JSX.Element {
  return (
    <div className="space-y-[var(--space-6)]">
      <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4">
        <div>
          <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
            SUBSECTION_02 // CLOUD_CREDENTIALS
          </Small>
          <Heading2>Certifications & Future Roadmap</Heading2>
        </div>
        <Badge variant="outline">ENTERPRISE_VALIDATED</Badge>
      </div>

      {items.length > 0 ? (
        <Grid cols={2} gap="md">
          {items.map((cert) => (
            <Card key={cert.id} elevation="l1">
              <CardHeader>
                <Flex justify="between" align="center" className="w-full">
                  <CardTitle className="text-base">{cert.title}</CardTitle>
                  <Badge variant={cert.status === 'Verified Active' ? 'dot' : 'outline'}>
                    {cert.status}
                  </Badge>
                </Flex>
              </CardHeader>
              <CardContent className="space-y-2">
                <Paragraph className="text-xs text-[var(--text-secondary)]">
                  Issuer: {cert.issuer} • {cert.issueDate}
                </Paragraph>
                {cert.credentialId && (
                  <CodeText className="text-[11px] text-[var(--text-tertiary)] block">
                    ID: {cert.credentialId}
                  </CodeText>
                )}
                {cert.verifyUrl && (
                  <div className="pt-2">
                    <Link href={cert.verifyUrl} isExternal className="text-xs font-mono">
                      VERIFY_CREDENTIAL ↗
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </Grid>
      ) : (
        <EmptyState
          title="NO_CERTIFICATIONS_FOUND"
          description="Zero cloud certifications active or listed in repository registry."
        />
      )}
    </div>
  );
}
