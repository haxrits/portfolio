import React from 'react';
import { notFound } from 'next/navigation';
import { GlobalLayoutWrapper } from '@/components/layout/GlobalLayoutWrapper';
import { CaseStudyTemplate, type CaseStudyData } from '@/components/case-study/CaseStudyTemplate';

// Structural Infrastructure Sample Data Contract (Matching strictly defined schemas)
const DUMMY_INFRASTRUCTURE_CASE_STUDIES: Record<string, CaseStudyData> = {
  'distributed-storage-engine': {
    id: 'proj-1',
    slug: 'distributed-storage-engine',
    title: 'Distributed Storage Engine',
    category: 'Systems',
    featured: true,
    summary:
      'A high-throughput distributed key-value storage engine implemented in Go, featuring Raft consensus protocol, write-ahead logging (WAL), and LSM-tree storage architecture.',
    architectureRole: 'Systems Architect & Lead Developer',
    repoUrl: 'https://github.com',
    demoUrl: 'https://orion.dev',
    techStack: ['Go', 'Raft', 'gRPC', 'LSM-Tree', 'Docker'],
    metrics: [
      { label: 'THROUGHPUT', value: '120k ops/sec' },
      { label: 'P99_LATENCY', value: '1.2ms' },
    ],
    publishedAt: '2025-11-01',
    contextOverview:
      'Designed to process massive write workloads with linear scalability across multi-node clusters while guaranteeing strict linearizable consistency under network partitions.',
    problemStatement:
      'Traditional relational storage engines experience severe lock contention and write amplification bottlenecks when handling concurrent distributed write streams.',
    systemConstraints: [
      'Maximum allowable P99 write latency budget capped at 2.0ms.',
      'Must maintain zero data loss (RPO=0) during unexpected node hardware crashes.',
      'Cluster re-election consensus must resolve under 300ms.',
    ],
    userResearch:
      'Audited distributed storage requirements across enterprise cloud infrastructure to identify lock contention bottlenecks.',
    highLevelArchitecture:
      'Architected using a partitioned log-structured merge-tree (LSM) storage engine integrated with gRPC transport pipelines and Raft consensus algorithms.',
    systemDesignDetails:
      'Memtables buffer incoming writes in memory before flushing immutable SSTables to disk asynchronously, minimizing disk head movement.',
    keyEngineeringDecisions: [
      {
        title: 'LSM-Tree over B+ Tree',
        rationale: 'LSM-trees convert random I/O operations into sequential disk writes, maximizing write throughput.',
      },
      {
        title: 'Custom Protocol Buffers over JSON',
        rationale: 'gRPC serialization reduces payload size by 68% and eliminates JSON parsing CPU overhead on high-frequency channels.',
      },
    ],
    architecturalTradeoffs: [
      {
        decision: 'Higher Read Amplification for Write Optimization',
        tradeOff: 'Reading non-indexed keys requires querying memtables and multiple SSTable levels, mitigated via Bloom filters.',
      },
    ],
    codeHighlightSnippet: {
      language: 'go',
      explanation: 'Core Raft consensus log append pipeline enforcing state machine synchronization.',
      code: `func (n *Node) AppendEntries(ctx context.Context, req *pb.AppendReq) (*pb.AppendResp, error) {
    n.mu.Lock()
    defer n.mu.Unlock()
    
    if req.Term < n.currentTerm {
        return &pb.AppendResp{Success: false, Term: n.currentTerm}, nil
    }
    return n.applyLogEntries(req.Entries)
}`,
    },
    technicalChallenges: ['Resolving distributed deadlocks during leader re-elections.'],
    performanceOptimizations: ['Zero-allocation byte buffer pooling to reduce Go garbage collection pauses by 38%.'],
    accessibilityStandards: ['Semantic HTML code block wrappers and high-contrast rendering.'],
    testingStrategy: 'Property-based deterministic testing and Jepsen partition simulation suites.',
    lessonsLearned: ['Explicit memory management structures are paramount even in garbage-collected runtimes.'],
    futureRoadmap: ['Implementing active-active multi-region cluster replication.'],
    verifiedImpact:
      'Achieved verified steady-state throughput of 120,000 write operations per second with P99 latency recorded at 1.2ms.',
  },
};

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<React.JSX.Element> {
  const resolvedParams = await params;
  const data = DUMMY_INFRASTRUCTURE_CASE_STUDIES[resolvedParams.slug];

  if (!data) {
    notFound();
  }

  return (
    <GlobalLayoutWrapper>
      <CaseStudyTemplate data={data} />
    </GlobalLayoutWrapper>
  );
}
